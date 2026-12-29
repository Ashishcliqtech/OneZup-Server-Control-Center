import StatusBadge from './StatusBadge.jsx';
import {config} from '../services/serverApi.js';
import {time,duration} from '../utils/dateFormatter.js';
export default function ServerStatusCard({server,shown,lastSuccess,children}){
  const {data,loading,error,checked}=server;
  const up=shown==='RUNNING'&&!error&&data?.launchTime?duration(checked-new Date(data.launchTime)):null;
  return <section className="card space-y-5" aria-live="polite">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-xl font-bold">OneZup Production Server</h1>{loading?<span className="h-10 w-40 animate-pulse rounded-full bg-slate-500/30"/>:<StatusBadge large value={shown}/>}</div>
    {error&&<p role="alert" className="text-sm text-yellow-500">⚠️ {error}{checked&&'. Showing the last known state.'}</p>}
    <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">{[['AWS region','ap-south-1 (Mumbai)'],['Instance ID',config.instanceId||data?.instanceId||'Not configured'],['Last status check',time(checked)],['Last successful operation',lastSuccess?`${lastSuccess.action}, ${time(lastSuccess.id)}`:'None recorded'],...(up?[['Uptime',up]]:[])].map(([k,v])=><div key={k}><dt className="opacity-60">{k}</dt><dd className="break-all font-medium">{v}</dd></div>)}</dl>
    {children}</section>}
