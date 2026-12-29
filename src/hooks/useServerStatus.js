import {useCallback,useEffect,useRef,useState} from 'react';
import {io} from 'socket.io-client';
import {config,getStatus} from '../services/serverApi.js';

export function useServerStatus(paused,authenticated=true){
  const [s,set]=useState({status:'UNKNOWN',loading:true,error:'',data:null,checked:null});
  const pending=useRef(null);
  const refresh=useCallback(()=>{
    if(!authenticated)return Promise.resolve(null);
    pending.current??=getStatus().then(data=>{
      const status=data.currentStatus||'UNKNOWN';
      set({status,data,loading:false,error:'',checked:Date.now()});
      return status;
    }).catch(error=>{
      set(previous=>({...previous,loading:false,error:`Status check failed: ${error.message}`}));
      return null;
    }).finally(()=>{pending.current=null});
    return pending.current;
  },[authenticated]);

  useEffect(()=>{
    if(!authenticated)return;
    const socket=io(config.api,{transports:['websocket','polling']});
    socket.on('server:status',data=>set(previous=>({...previous,status:data.serverStatus||'UNKNOWN',loading:false,checked:Date.now(),data:{...previous.data,...data}})));
    return()=>socket.disconnect();
  },[authenticated]);

  useEffect(()=>{
    if(paused||!authenticated)return;
    let timer,live=true;
    const loop=async()=>{await refresh();if(live)timer=setTimeout(loop,config.idle)};
    loop();
    return()=>{live=false;clearTimeout(timer)};
  },[paused,authenticated,refresh]);
  return {...s,refresh};
}
