import {useEffect,useRef,useState} from 'react';
import {sendAction} from '../services/serverApi.js';
const KEY='onezup.activity';
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:[]}catch{return[]}};
export function useServerActions({busy,setBusy,server,notify}){
  const [logs,setLogs]=useState(load),lock=useRef(false),alive=useRef(true);
  useEffect(()=>{alive.current=true;return()=>{alive.current=false}},[]);
  useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(logs))}catch{/* storage blocked */}},[logs]);
  async function run(action){
    if(lock.current)return;
    lock.current=true;setBusy(action);
    const started=Date.now();
    let previous=server.status||'UNKNOWN',last=previous,api='Not sent',result='Failed';
    try{
      const response=await sendAction(action);
      api='Accepted';
      result='Success';
      last=response.operation?.requestedStatus||last;
      notify('success',`Server ${action==='START'?'start':'stop'} request completed`);
      await server.refresh();
    }catch(error){
      api=error.message;
      result='Failed';
      notify('error',error.message);
      await server.refresh();
    }
    finally{
      setLogs(l=>[{id:started,action,api,result,previous,next:last,duration:Date.now()-started},...l].slice(0,100));
      lock.current=false;setBusy(null);
    }
  }
  return {logs,run,clear:()=>setLogs([]),busy};
}
