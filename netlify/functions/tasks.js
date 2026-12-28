const crypto = require('node:crypto');
const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
const inactive=s=>['paused','finished','unverified'].includes(String(s).trim().toLowerCase());
const headers=['ID','Task short name','Task official name','Task URL','Task status','Last Investigated','Acknowledged Message IDs'];
const museHeaders=['Last output','Last output at'];
const isMuse=r=>typeof r[0]==='string'&&r[0].startsWith('Muse_')&&/\[Muse\]/i.test(String(r[2]||''));
const split=s=>String(s||'').split(',').map(x=>x.trim()).filter(Boolean);
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const snapshot=(r,p)=>isMuse(r)?hash([r[0],r[2],r[4],r[5]||'',r[6]||'',r[7]||'',r[8]||'']):hash([r[0],r[4],r[5]||'',p]);
function museAcknowledgement(r,stamp){
 const output=String(r[7]||'');
 // Only explicit, machine-readable message ID lines are accepted.
 const ids=output.split(/\r?\n/).flatMap(line=>{
  const match=line.match(/^\s*(?:Acknowledged message IDs|Message IDs)\s*:\s*(.*?)\s*$/i);
  if(!match)return [];
  const list=match[1].split(/[,\s]+/).filter(Boolean);
  return list.length&&list.every(id=>/^[A-Za-z0-9_-]{8,256}$/.test(id))?list:[];
 });
 const outputAt=String(r[8]||'').trim();
 const additions=ids.length?ids:outputAt?[outputAt]:[];
 if(!additions.length)return null;
 const previous=String(r[6]||'');
 const existing=new Set(split(previous));
 const extra=[...new Set(additions)].filter(id=>!existing.has(id));
 const acknowledged=previous+(extra.length?(previous?',':'')+extra.join(','):'');
 return [String(r[4]||'').trim().toLowerCase()==='paused'?'Paused':'Grey',stamp,acknowledged];
}
// Mark as unread: the colour comes from the page if it still remembers it, otherwise from the task's last finished run on Run History (AM-11).
const unreadColours=['Green','Blue','Partial','Blocked'];
function colourFromRuns(rows,id){
 for(let i=rows.length-1;i>=0;i--){
  const r=rows[i];if(r[1]!==id||!['Success','Partial','Failed'].includes(r[5]))continue;
  const got=Number(r[6])>0;
  return r[5]==='Success'?(got?'Green':'Blue'):got?'Partial':'Blocked';
 }
 return null;
}
function museUnread(r,status,before){
 const at=String(r[8]||'').trim();
 const acknowledged=split(r[6]).filter(x=>x!==at).join(',');
 const now=String(r[5]||''),was=typeof before==='string'?before.trim():'';
 const earlier=was===''||(/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(was)&&Date.parse(was)<=Date.parse(now));
 return [status,typeof before==='string'&&earlier?was:now,acknowledged];
}
function equal(a,b){const x=Buffer.from(a||''),y=Buffer.from(b||'');return x.length===y.length&&crypto.timingSafeEqual(x,y);}
exports.handler=async(event)=>{
 const post=event.httpMethod==='POST';
 if(!post&&event.httpMethod!=='GET')return reply(405,{error:'Method not allowed'});
 if(!require('./lib/session').authorized(event))return reply(401,{error:'Google sign-in required'});
 if(post&&(event.headers?.origin||event.headers?.Origin)!=='https://fabulous-zabaione-d900e4.netlify.app')return reply(403,{error:'Invalid request origin'});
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
 async function read(range,query=''){const res=await fetch(base+encodeURIComponent(range)+query,{headers:auth});if(!res.ok)throw Error('Sheets read failed ('+res.status+')');return (await res.json()).values||[];}
 const values=await read("'Task Status'!A:J");
 if(!headers.every((x,i)=>values[0]?.[i]===x))return reply(502,{error:'Unexpected sheet headers'});
 const specs=await read("'Task Specifications'!A1:B16");
 const rentalName=specs.find(r=>r[0]==='Task')?.[1];
 const pending=split(specs.find(r=>r[0]==='Pending message IDs')?.[1]);
 const pendingFor=r=>!isMuse(r)&&r[2]===rentalName?pending:[];
 // One entry per finished run in the period set in Performance B1, from that tab's workings (columns Q to W). The page still works if it can't be read.
 let runs=[],statsDays='';
 if(!post)try{const raw='?valueRenderOption=UNFORMATTED_VALUE';const [days,rows]=await Promise.all([read("'Performance'!B1",raw),read("'Performance'!Q4:W",raw)]);statsDays=String(days[0]?.[0]||'');
 runs=rows.filter(r=>r[0]&&typeof r[1]==='number'&&r[5]===true&&['Success','Partial','Failed'].includes(r[3])).map(r=>{const [task,agent]=String(r[0]).split('|');return {task,agent,started:r[1],minutes:typeof r[2]==='number'&&r[2]>=0?r[2]:null,outcome:r[3],results:Number(r[4])||0,unit:String(r[6]||'')};});}catch{}
 if(!post)return reply(200,{runs,statsDays,tasks:values.slice(1).filter(r=>r[0]&&r[2]).map(r=>({id:r[0],shortName:r[1]||'',name:r[2],url:r[3]||'',status:r[4]||'Unknown',about:String(r[9]||''),lastInvestigated:r[5]||'',snapshot:snapshot(r,pendingFor(r)),...(isMuse(r)?{lastOutput:String(r[7]||''),lastOutputAt:String(r[8]||''),idUnique:values.slice(1).filter(x=>x[0]===r[0]).length===1}:{} )}))});
 let input;try{input=JSON.parse(event.body||'{}')}catch{return reply(400,{error:'Invalid request'})}
 if(typeof input.id!=='string'||typeof input.snapshot!=='string')return reply(400,{error:'Missing task ID or snapshot'});
 const matches=values.map((r,i)=>({r,i})).filter(x=>x.i>0&&x.r[0]===input.id);
 if(matches.length!==1)return reply(409,{error:'Task row missing or duplicated'});
 const {r,i}=matches[0];
 if(input.id.startsWith('Muse_')||/\[Muse\]/i.test(String(r[2]||''))){
  if(!isMuse(r)||!['acknowledgeMuse','unreadMuse'].includes(input.action))return reply(409,{error:'Muse identity or action mismatch'});
  if(!museHeaders.every((x,j)=>values[0]?.[j+7]===x))return reply(502,{error:'Unexpected Muse output headers'});
  if(snapshot(r,[])!==input.snapshot)return reply(409,{error:'Results changed; refresh before acknowledging'});
  // Re-read the complete registry to detect reordered/duplicate rows and changed output.
  const fresh=await read("'Task Status'!A:I");
  const found=fresh.map((row,index)=>({row,index})).filter(x=>x.index>0&&x.row[0]===input.id);
  if(![...headers,...museHeaders].every((x,j)=>fresh[0]?.[j]===x)||found.length!==1||!isMuse(found[0].row)||snapshot(found[0].row,[])!==input.snapshot)return reply(409,{error:'Muse row or output changed; refresh before acknowledging'});
  const current=found[0].row, rowNumber=found[0].index+1;
  const stamp=new Date().toISOString();let next;
  if(input.action==='unreadMuse'){
   if(!/^gr[ae]y$/i.test(String(current[4]||'').trim()))return reply(409,{error:'Only a report marked as read can be marked as unread'});
   const colour=unreadColours.includes(input.previousStatus)?input.previousStatus:colourFromRuns(await read("'Run History'!A:G"),input.id);
   if(!colour)return reply(409,{error:'No finished run found, so the old colour is not known'});
   next=museUnread(current,colour,input.previousInvestigated);
  }else next=museAcknowledgement(current,stamp);
  if(!next)return reply(409,{error:'No output timestamp or explicit message IDs to acknowledge'});
  const range="'Task Status'!E"+rowNumber+":G"+rowNumber;
  const write=await fetch(base+encodeURIComponent(range)+'?valueInputOption=RAW',{method:'PUT',headers:{...auth,'Content-Type':'application/json'},body:JSON.stringify({values:[next]})});
  if(!write.ok)return reply(502,{error:'Muse acknowledgement write failed ('+write.status+')'});
  const check=(await read("'Task Status'!A"+rowNumber+":I"+rowNumber))[0]||[];
  if(check[0]!==input.id||!isMuse(check)||next.some((v,j)=>String(check[j+4]||'')!==v)||String(check[7]||'')!==String(current[7]||'')||String(check[8]||'')!==String(current[8]||''))return reply(409,{error:'Muse acknowledgement readback mismatch; refresh'});
  return reply(200,{status:next[0],lastInvestigated:next[1],snapshot:snapshot(check,[])});
 }
 if(['acknowledgeMuse','unreadMuse'].includes(input.action))return reply(409,{error:'Not a Muse task'});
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