const MAP={pending:'STARTING',running:'RUNNING',stopping:'STOPPING',stopped:'STOPPED','shutting-down':'STOPPING',terminated:'TERMINATED'};
export const mapState=s=>MAP[String(s).toLowerCase()]||'UNKNOWN';
export function parseStatus(body,instanceId){
  const d=typeof body?.body==='string'?JSON.parse(body.body):body;
  if(body?.statusCode>=400||!d||!MAP[String(d.state).toLowerCase()])throw new Error('Invalid status response');
  if(instanceId&&d.instanceId!==instanceId)throw new Error('Status is for a different instance');
  return {...d,status:mapState(d.state)};
}
export const canRun=(action,status,allowUnknown=false)=>{
  if(status==='UNKNOWN'&&allowUnknown)return true;
  return status===(action==='START'?'STOPPED':'RUNNING');
};
