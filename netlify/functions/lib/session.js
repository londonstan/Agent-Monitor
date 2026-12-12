const crypto=require('node:crypto');
const origin='https://fabulous-zabaione-d900e4.netlify.app';
const accessHash='2fb0f5b81dd5a07cb6a8daeb812c017ac552406e7d1cf5c899a62e1b145f7376';
const lifetime=365*24*60*60;
const key=()=>process.env.GOOGLE_PRIVATE_KEY||null;
const digest=s=>crypto.createHash('sha256').update(s).digest('hex');
const equal=(a,b)=>typeof a==='string'&&typeof b==='string'&&a.length===b.length&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
const mac=(body,k)=>crypto.createHmac('sha256',k).update('agent-monitor-private-link-v1:'+accessHash+':'+body).digest('base64url');
const response=(statusCode,body,headers={})=>({statusCode,headers:{'Cache-Control':'no-store','Content-Type':'text/plain; charset=utf-8','Referrer-Policy':'no-referrer',...headers},body});
function authorized(event){
 try {
  const k=key();if(!k)return false;
  const value=(event.headers?.cookie||event.headers?.Cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('am_session='))?.slice(11)||'';
  const [body,sig,extra]=value.split('.');
  if(extra||!body||!sig||!equal(sig,mac(body,k)))return false;
  const d=JSON.parse(Buffer.from(body,'base64url'));
  return d.kind==='private-link'&&d.exp>Date.now();
 }catch{return false}
}
async function login(event){
 if(event.httpMethod==='POST'){
  if((event.headers?.origin||event.headers?.Origin)!==origin)return response(403,'Invalid origin');
  const k=key();if(!k)return response(503,'Sheets service account is not configured in Netlify');
  let token;try{token=JSON.parse(event.body||'{}').token}catch{return response(400,'Invalid request')}
  if(typeof token!=='string'||token.length>128||!equal(digest(token),accessHash))return response(403,'Invalid private access link');
  const body=Buffer.from(JSON.stringify({kind:'private-link',exp:Date.now()+lifetime*1000})).toString('base64url');
  return response(200,'OK',{'Set-Cookie':'am_session='+body+'.'+mac(body,k)+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+lifetime});
 }
 if(event.httpMethod!=='GET')return response(405,'Method not allowed');
 if(authorized(event))return response(302,'',{Location:origin+'/'});
 return response(200,`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Agent Monitor</title></head><body><p id="message">Open your private Agent Monitor access link to activate this browser. No password is required.</p><script>const token=location.hash.slice(1);if(token){history.replaceState(null,'',location.pathname);document.getElementById('message').textContent='Activating this browser…';fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token})}).then(async r=>{if(!r.ok)throw Error(await r.text());location.replace('/')}).catch(e=>{document.getElementById('message').textContent=e.message})}</script></body></html>`,{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'"});
}
async function callback(event){return login(event)}
module.exports={authorized,login,callback,response};
