import {LayoutDashboard,Server,History,Settings} from 'lucide-react';
export const PAGES={Dashboard:LayoutDashboard,'Server Management':Server,'Activity Logs':History,Settings};
export default function Sidebar({page,go}){return <nav className="flex gap-1 overflow-x-auto p-3 md:w-56 md:flex-col">{Object.entries(PAGES).map(([n,I])=><button key={n} onClick={()=>go(n)} aria-current={page===n?'page':undefined} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 text-sm ${page===n?'bg-sky-500/15 text-sky-500':'opacity-70 hover:opacity-100'}`}><I size={18}/>{n}</button>)}</nav>}
