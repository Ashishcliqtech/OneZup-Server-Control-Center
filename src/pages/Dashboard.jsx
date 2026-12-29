import {useCallback,useState} from 'react';
import ServerActionButtons from '../components/ServerActionButtons.jsx';
import {useServerStatus} from '../hooks/useServerStatus.js';
import {useServerActions} from '../hooks/useServerActions.js';

export default function Dashboard(){
  const [busy,setBusy]=useState(null);
  const notify=useCallback(()=>{},[]);
  const server=useServerStatus(!!busy);
  const {run}=useServerActions({busy,setBusy,server,notify});

  return (
    <main className="server-controls">
      <ServerActionButtons status={server.status} blocked={false} busy={busy} ask={run}/>
    </main>
  );
}
