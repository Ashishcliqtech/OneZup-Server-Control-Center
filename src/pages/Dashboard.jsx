import {useCallback,useEffect,useState} from 'react';
import ServerActionButtons from '../components/ServerActionButtons.jsx';
import {useServerStatus} from '../hooks/useServerStatus.js';
import {useServerActions} from '../hooks/useServerActions.js';
import {getToken,getStatus,login,setToken} from '../services/serverApi.js';

export default function Dashboard(){
  const [busy,setBusy]=useState(null);
  const [authenticated,setAuthenticated]=useState(!!getToken());
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [authError,setAuthError]=useState('');
  const notify=useCallback(()=>{},[]);
  const server=useServerStatus(!!busy);
  const {run}=useServerActions({busy,setBusy,server,notify});
  useEffect(()=>{if(authenticated)getStatus().catch(()=>setToken(null))},[authenticated]);

  async function submitLogin(event){
    event.preventDefault();
    setAuthError('');
    try{
      const response=await login(username,password);
      setToken(response.token);
      setAuthenticated(true);
    }catch(error){
      setAuthError(error.message);
    }
  }

  if(!authenticated){
    return (
      <main className="server-controls">
        <form className="login-form" onSubmit={submitLogin}>
          <h1>OneZup Control</h1>
          <input aria-label="Username" value={username} onChange={event=>setUsername(event.target.value)} placeholder="Username" required/>
          <input aria-label="Password" type="password" value={password} onChange={event=>setPassword(event.target.value)} placeholder="Password" required/>
          {authError&&<p role="alert">{authError}</p>}
          <button type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main className="server-controls">
      <ServerActionButtons status={server.status} blocked={false} busy={busy} ask={run}/>
    </main>
  );
}
