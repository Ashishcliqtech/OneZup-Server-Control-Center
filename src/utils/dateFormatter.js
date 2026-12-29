export const time=t=>t?new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'medium'}):'—';
export const duration=ms=>{const s=Math.floor(ms/1000);return s<60?`${s}s`:s<3600?`${Math.floor(s/60)}m ${s%60}s`:`${Math.floor(s/3600)}h ${Math.floor(s/60)%60}m`};
