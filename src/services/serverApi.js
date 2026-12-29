const env=import.meta.env;
export const config={api:env.VITE_API_URL||'http://localhost:5000',idle:10000,busy:5000,timeout:120000};
export function getToken(){try{return localStorage.getItem('onezup.token')}catch{return null}}
export function setToken(token){try{token?localStorage.setItem('onezup.token',token):localStorage.removeItem('onezup.token')}catch{}}

async function request(path,options={}){
  const token=getToken();
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),15000);
  try{
    const response=await fetch(`${config.api}${path}`,{
      ...options,
      headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{}),...options.headers},
      signal:controller.signal
    });
    const body=await response.json().catch(()=>({success:false,message:'Invalid server response'}));
    if(!response.ok)throw Object.assign(new Error(body.message||`HTTP ${response.status}`),{rejected:response.status>=400&&response.status<500,body});
    return body;
  }catch(error){
    if(error.name==='AbortError')throw new Error('Request timed out');
    if(error instanceof TypeError)throw new Error('Network or CORS error');
    throw error;
  }finally{clearTimeout(timer)}
}

export const login=(username,password)=>request('/api/auth/login',{method:'POST',body:JSON.stringify({username,password})});
export const logout=()=>request('/api/auth/logout',{method:'POST',body:'{}'});
export const getStatus=()=>request('/api/server/status');
export const getOverview=()=>request('/api/dashboard/overview');
export const sendAction=action=>request(`/api/server/${action.toLowerCase()}`,{method:'POST',body:'{}',headers:{'Idempotency-Key':globalThis.crypto?.randomUUID?.()||String(Date.now())}});
