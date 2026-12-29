import {parseStatus} from '../utils/statusMapper.js';
const env=import.meta.env;
export const config={start:env.VITE_START_API_URL,stop:env.VITE_STOP_API_URL,status:env.VITE_STATUS_API_URL,instanceId:env.VITE_INSTANCE_ID||'',
  idle:Number(env.VITE_STATUS_POLL_INTERVAL)||10000,busy:Number(env.VITE_OPERATION_POLL_INTERVAL)||5000,timeout:Number(env.VITE_OPERATION_TIMEOUT)||120000};
async function request(url,method){
  if(!url)throw new Error('API URL is not configured');
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{
    const r=await fetch(url,{method,signal:c.signal,cache:'no-store'});
    const text=await r.text();
    if(!r.ok)throw Object.assign(new Error(`HTTP ${r.status}`),{rejected:true});
    let body=text;try{body=JSON.parse(text)}catch{/* plain text */}
    if(body?.statusCode>=400||body?.errorMessage)throw Object.assign(new Error('API reported an error'),{rejected:true});
    return body;
  }catch(e){
    if(e.name==='AbortError')throw new Error('Request timed out');
    if(e instanceof TypeError)throw new Error('Network or CORS error');
    throw e;
  }finally{clearTimeout(t)}
}
export const getStatus=async()=>parseStatus(await request(config.status,'GET'),config.instanceId);
export const sendAction=a=>a==='START'?request(config.start,env.VITE_START_METHOD||'POST'):request(config.stop,env.VITE_STOP_METHOD||'POST');
