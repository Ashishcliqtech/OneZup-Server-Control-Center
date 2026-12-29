import {Moon,Sun,UserCircle} from 'lucide-react';
export default function Navbar({light,toggle}){return <header className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
<div className="flex items-center gap-3"><img src="/favicon.svg" alt="" className="h-9 w-9"/><b>OneZup Server Control Center</b></div>
<div className="flex items-center gap-3"><button onClick={toggle} aria-label="Toggle theme" className="p-2">{light?<Moon size={20}/>:<Sun size={20}/>}</button><span className="hidden items-center gap-2 text-sm sm:flex"><UserCircle/>Admin</span></div></header>}
