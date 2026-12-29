import {time} from '../utils/dateFormatter.js';
export default function StatisticsCards({status,logs}){const n=a=>logs.filter(l=>l.action===a&&l.api!=='Not sent').length;
return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[['Current server status',status],['Start operations (this browser)',n('START')],['Stop operations (this browser)',n('STOP')],['Last server activity',logs[0]?time(logs[0].id):'None yet']].map(([k,v])=><div key={k} className="card"><p className="text-sm opacity-60">{k}</p><p className="mt-2 text-lg font-bold">{v}</p></div>)}</div>}
