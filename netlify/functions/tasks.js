const crypto = require('node:crypto');
const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
const safeEqual=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&crypto.timingSafeEqual(x,y)};
exports.handler=async(event)=>{
 if(event.httpMethod!=='GET')return reply(405,{error:'Method not allowed'});
 const expected=process.env.DASHBOARD_ACCESS_KEY;
 if(!expected)return reply(503,{error:'Dashboard access key not configured'});
 if(!safeEqual(event.headers.authorization||event.headers.Authorization||'', 'Bearer '+expected))return reply(401,{error:'Unauthorized'});
 try{
 const email=process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
 const privateKey=(process.env.GOOGLE_PRIVATE_KEY||'').replace(/\\n/g,'\n');
 const spreadsheet=process.env.GOOGLE_SPREADSHEET_ID;
 if(!email||!privateKey||!spreadsheet)return reply(503,{error:'Sheets connection not configured'});
 const now=Math.floor(Date.now()/1000), enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
 const unsigned=enc({alg:'RS256',typ:'JWT'})+'.'+enc({iss:email,scope:'https://www.googleapis.com/auth/spreadsheets.readonly',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
 const jwt=unsigned+'.'+crypto.sign('RSA-SHA256',Buffer.from(unsigned),privateKey).toString('base64url');
 const token=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:jwt})});
 if(!token.ok)throw Error('Google authentication failed');
 const {access_token}=await token.json();
 const data=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+encodeURIComponent(spreadsheet)+'/values/'+encodeURIComponent("'Task Status'!A:E"),{headers:{Authorization:'Bearer '+access_token}});
 if(!data.ok)throw Error('Sheets read failed');
 const {values=[]}=await data.json();
 const header=['ID','Task short name','Task official name','Task URL','Task status'];
 if(!header.every((x,i)=>values[0]?.[i]===x))return reply(502,{error:'Unexpected sheet headers'});
 return reply(200,{tasks:values.slice(1).filter(r=>r[0]&&r[2]).map(r=>({id:r[0],shortName:r[1]||'',name:r[2],url:r[3]||'',status:r[4]||'Unknown'}))});
 }catch(e){return reply(502,{error:'Unable to read private spreadsheet'});}
};