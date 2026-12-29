import axios from 'axios';

export async function callAwsAction(action) {
  const url=action==='START'?process.env.START_API_URL:process.env.STOP_API_URL;
  if(!url)throw new Error(`${action} API URL is not configured`);
  const response=await axios.post(url,{},{
    timeout:Number(process.env.OPERATION_TIMEOUT)||120000,
    headers:{'Content-Type':'application/json'}
  });
  if(response.status>=400)throw new Error(`AWS API returned HTTP ${response.status}`);
  return {status:response.status,data:response.data};
}
