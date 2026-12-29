import {useCallback,useEffect,useRef,useState} from 'react';
import {config,getStatus} from '../services/serverApi.js';
export function useServerStatus(paused){
  const [s,set]=useState({status:'UNKNOWN',loading:!!config.status,error:config.status?'':'Status verification unavailable',data:null,checked:null});
  const pending=useRef(null);
  const refresh=useCallback(()=>{
    if(!config.status)return Promise.resolve(null);
    pending.current??=getStatus().then(data=>{set({status:data.status,data,loading:false,error:'',checked:Date.now()});return data.status})
      .catch(e=>{set(p=>({...p,loading:false,error:`Status check failed: ${e.message}`}));return null})
      .finally(()=>{pending.current=null});
    return pending.current;
  },[]);
  useEffect(()=>{
    if(paused)return;
    let t,live=true;
    const loop=async()=>{await refresh();if(live)t=setTimeout(loop,config.idle)};
    loop();return()=>{live=false;clearTimeout(t)};
  },[paused,refresh]);
  return {...s,refresh};
}
