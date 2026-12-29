import {useEffect,useRef} from 'react';
export default function ConfirmationModal({action,onClose,onConfirm}){
  const ref=useRef();
  useEffect(()=>{if(action)ref.current.showModal();else ref.current.close()},[action]);
  return <dialog ref={ref} onClose={onClose} className="w-[min(28rem,92vw)] rounded-2xl bg-slate-900 p-6 text-slate-100 backdrop:bg-black/70">
    <h2 className="text-lg font-bold">{action==='STOP'?'Stop server':'Start server'}</h2>
    <p className="my-4">Are you sure you want to {action==='STOP'?'stop':'start'} the OneZup Production Server?</p>
    <div className="flex justify-end gap-3"><button autoFocus className="btn border border-slate-600" onClick={onClose}>Cancel</button><button className={`btn text-white ${action==='STOP'?'bg-red-600':'bg-emerald-600'}`} onClick={onConfirm}>{action==='STOP'?'Stop':'Start'} server</button></div></dialog>}
