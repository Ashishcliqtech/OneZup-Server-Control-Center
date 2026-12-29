import {useCallback,useEffect,useState} from 'react';
import ServerActionButtons from '../components/ServerActionButtons.jsx';
import {useServerStatus} from '../hooks/useServerStatus.js';
import {useServerActions} from '../hooks/useServerActions.js';
import {getStatus} from '../services/serverApi.js';

export default function Dashboard(){
  const [busy,setBusy]=useState(null);
  const [feedback,setFeedback]=useState(null);
  const notify=useCallback((type,text)=>setFeedback({type,text}),[]);
  const server=useServerStatus(!!busy,true);
  const {run}=useServerActions({busy,setBusy,server,notify});
  useEffect(()=>{if(!feedback)return;const timer=setTimeout(()=>setFeedback(null),6000);return()=>clearTimeout(timer)},[feedback]);
  useEffect(()=>{getStatus().catch(()=>{})},[]);

  return (
    <main className="server-controls server-control-view">
      <section className="control-panel" aria-live="polite">
        <h1>OneZup Production Server</h1>
        <div className="status-line">
          <span>Last recorded status</span>
          <strong>{server.status}</strong>
        </div>
        {server.data?.lastActionBy&&<p className="actor-line">Last action by <strong>{server.data.lastActionBy}</strong></p>}
        <ServerActionButtons status={server.status} busy={busy} ask={run}/>
        {feedback&&<p className={`feedback ${feedback.type}`}>{feedback.text}</p>}
        <p className="status-note">Status based on the last successful API operation. Actual AWS instance state is not independently verified.</p>
      </section>
    </main>
  );
}
