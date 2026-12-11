const crypto = require('node:crypto');
const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
const inactive=s=>['paused','finished','unverified'].includes(String(s).trim().toLowerCase());
const headers=['ID','Task short name','Task official name','Task URL','Task status','Last Investigated','Acknowledged Message IDs'];
const split=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean);
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const snapshot=(r,p)=>hash([r[0],r[4],r[5]||'',p]);
function equal(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&crypto.timingSafeEqual(x,y);}
exports.handler=async(event)=>{
 const post=event.httpMethod==='POST';
 if(!post&&event.httpMethod!=='GET')return reply(405,{error:'Method not allowed'});
 if(post){
   const secret=process.env.AGENT_MONITOR_WRITE_TOKEN;
   if(!secret||secret.length<24)return reply(503,{error:'Secure acknowledgement token not configured'});
   if(!equal(event.headers?.authorization||event.headers?.Authorization,'Bearer '+secret))return reply(401,{error:'Acknowledgement authentication required'});
 }
 try{
 const email=process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
 const privateKey=(process.env.GOOGLE_PRIVATE_KEY||'').replace(/\\n/g,'\n');
 const spreadsheet=process.env.GOOGLE_SPREADSHEET_ID;
 if(!email||!privateKey||!spreadsheet)return reply(503,{error:'Sheets connection not configured'});
 const now=Math.floor(Date.now()/1000),enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
 const unsigned=enc({alg:'RS256',typ:'JWT'})+'.'+enc({iss:email,scope:'https://www.googleapis.com/auth/spreadsheets'+(post?'':'.readonly'),aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
 const jwt=unsigned+'.'+crypto.sign('RSA-SHA256',Buffer.from(unsigned),privateKey).toString('base64url');
 const token=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:jwt})});
 if(!token.ok)throw Error('Google authentication failed');
 const {access_token}=await token.json();
 const base='https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(spreadsheet)+'/values/';
 const auth={Authorization:'Bearer '+access_token};
 async function read(range){const res=await fetch(base+encodeURIComponent(range),{headers:auth});if(!res.ok)throw Error('Sheets read failed ('+res.status+')');return (await res.json()).values||[];}
 const values=await read("'Task Status'!A:G");
 if(!headers.every((x,i)=>values[0]?.[i]===x))return reply(502,{error:'Unexpected sheet headers'});
 const specs=await read("'Task Specifications'!A1:B16");
 const rentalName=specs.find(r=>r[0]==='Task')?.[1];
 const pending=split(specs.find(r=>r[0]==='Pending message IDs')?.[1]);
 const pendingFor=r=>r[2]===rentalName?pending:[];
 if(!post)return reply(200,{tasks:values.slice(1).filter(r=>r[0]&&r[2]).map(r=>({id:r[0],shortName:r[1]||'',name:r[2],url:r[3]||'',status:r[4]||'Unknown',lastInvestigated:r[5]||'',snapshot:snapshot(r,pendingFor(r))}))});
 let input;try{input=JSON.parse(event.body||'{}')}catch{return reply(400,{error:'Invalid request'})}
 if(typeof input.id!=='string'||typeof input.snapshot!=='string')return reply(400,{error:'Missing task ID or snapshot'});
 const matches=values.map((r,i)=>({r,i})).filter(x=>x.i>0&&x.r[0]===input.id);
 if(matches.length!==1)return reply(409,{error:'Task row missing or duplicated'});
 const {r,i}=matches[0];
 if(inactive(r[4]))return reply(409,{error:'Inactive task cannot be acknowledged'});
 if(snapshot(r,pendingFor(r))!==input.snapshot)return reply(409,{error:'Results changed; refresh before acknowledging'});
 const stamp=new Date().toISOString(), acknowledged=[...new Set([...split(r[6]),...pendingFor(r)])].join(',');
 const range="'Task Status'!E"+(i+1)+":G"+(i+1);
 const next=['Grey',stamp,acknowledged];
 const write=await fetch(base+encodeURIComponent(range)+'?valueInputOption=RAW',{method:'PUT',headers:{...auth,'Content-Type':'application/json'},body:JSON.stringify({values:[next]})});
 if(!write.ok)return reply(502,{error:'Sheets acknowledgement write failed ('+write.status+')'});
 const check=(await read(range))[0]||[];
 if(next.some((v,j)=>String(check[j]||'')!==v))return reply(409,{error:'Acknowledgement readback mismatch; refresh'});
 return reply(200,{status:'Grey',lastInvestigated:stamp});
 }catch(e){return reply(502,{error:'Spreadsheet operation failed: '+e.message});}
};