import {Play,Square,Loader2} from 'lucide-react';

export default function ServerActionButtons({busy,ask,status}) {
  const transitional=status==='STARTING'||status==='STOPPING';
  return (
    <div className="action-buttons" role="group" aria-label="Server controls">
      {[['START',Play,'start-button'],['STOP',Square,'stop-button']].map(([action,Icon,className])=>(
        <button
          key={action}
          type="button"
          className={className}
          disabled={!!busy||transitional}
          onClick={()=>ask(action)}
          aria-busy={busy===action}
        >
          {busy===action?<Loader2 className="animate-spin" size={24}/>:<Icon size={24}/>}
          <span>{busy===action?(action==='START'?'STARTING':'STOPPING'):action}</span>
        </button>
      ))}
    </div>
  );
}
