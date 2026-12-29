import {useEffect,useRef,useState} from 'react';
import {config,sendAction} from '../services/serverApi.js';
import {canRun} from '../utils/statusMapper.js';
import {verify} from '../utils/verify.js';
const KEY='onezup.activity';
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:[]}catch{return[]}};
export function useServerActions({busy,setBusy,server,notify}){
  const [logs,setLogs]=useState(load),lock=useRef(false),alive=useRef(true);
  useEffect(()=>{alive.current=true;return()=>{alive.current=false}},[]);
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(logs))}catch{/* storage blocked */}},[logs]);
  async function run(action){
    if(lock.current)return;
    lock.current=true;setBusy(action);
    const started=Date.now(),target=action==='START'?'RUNNING':'STOPPED';
    let previous='UNKNOWN',last='UNKNOWN',api='Not sent',result='Failed';
    try{
      const now=config.status?await server.refresh():null;
      if(config.status&&now&&!canRun(action,now))throw new Error(`Cannot ${action.toLowerCase()}: current state is ${now}`);
      if(now){previous=last=now}
      try{await sendAction(action);api='Accepted'}
      catch(e){api=e.message;if(e.rejected)throw e;notify('warn',`${e.message}. Checking the actual server state.`)}
      if(!config.status){
        result='Accepted';
        notify('success',`Server ${action==='START'?'start':'stop'} request accepted. Configure the status API to verify it.`);
        return;
      }
      const ok=await verify({target,interval:config.busy,timeout:config.timeout,alive:()=>alive.current,
        getStatus:async()=>{const v=await server.refresh();if(v)last=v;return v}});
      if(!ok)throw new Error('Operation timed out. Server status could not be confirmed.');
      result='Success';notify('success',`Server confirmed ${target}`);
    }catch(e){notify('error',e.message)}
    finally{
      setLogs(l=>[{id:started,action,api,result,previous,next:last,duration:Date.now()-started},...l].slice(0,100));
      lock.current=false;setBusy(null);
    }
  }
  return {logs,run,clear:()=>setLogs([]),busy};
}
