const wait=ms=>new Promise(r=>setTimeout(r,ms));
// Resolves true only when the status source reports the target state.
export async function verify({target,getStatus,interval,timeout,alive=()=>true}){
  const end=Date.now()+timeout;
  while(alive()&&Date.now()<end){
    await wait(Math.min(interval,Math.max(0,end-Date.now())));
    if((await getStatus())===target)return true;
  }
  return false;
}
