import { Link } from 'react-router-dom'
import { ArrowRight, Search, BookOpen, GraduationCap, FileText } from 'lucide-react'

export default function Landing() {
  return <div className="min-h-screen bg-white">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5"><Link to="/" className="flex items-center gap-2 text-xl font-bold"><span className="rounded-xl bg-indigo-600 p-2 text-white"><BookOpen size={20}/></span>NotesHub</Link><div className="flex gap-2"><Link to="/login" className="rounded-xl px-4 py-2 text-sm font-bold text-slate-700">Log in</Link><Link to="/signup" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-indigo-200">Sign up</Link></div></header>
    <main className="mx-auto max-w-7xl px-5 pb-16 pt-12 text-center sm:pt-20"><span className="rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">Your campus study library</span><h1 className="mx-auto mt-7 max-w-4xl text-4xl font-black leading-tight text-slate-950 sm:text-6xl">Learn better with <span className="text-indigo-600">shared knowledge.</span></h1><p className="mx-auto mt-5 max-w-2xl text-lg text-slate-500">Find class notes, previous papers, assignments, and unit-wise study material shared by students like you.</p>
      <div className="mx-auto mt-8 flex max-w-2xl items-center rounded-2xl border bg-white p-2 shadow-soft"><Search className="ml-3 text-slate-400"/><input className="min-w-0 flex-1 px-3 py-3 outline-none" placeholder="Search notes, subjects or topics…"/><Link to="/explore" className="hidden rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white sm:block">Explore</Link></div>
      <div className="mt-16 grid gap-5 text-left sm:grid-cols-3">{[{icon:FileText,title:'Notes & Papers',copy:'Organized resources for every semester'},{icon:GraduationCap,title:'Made for Students',copy:'Built around real college needs'},{icon:BookOpen,title:'Share Knowledge',copy:'Upload and help your classmates'}].map(({icon:Icon,title,copy}) => <div key={title} className="rounded-2xl border border-slate-100 p-6 shadow-sm"><Icon className="text-indigo-600"/><h2 className="mt-4 font-bold">{title}</h2><p className="mt-1 text-sm text-slate-500">{copy}</p></div>)}</div>
      <Link to="/signup" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white">Start learning <ArrowRight size={18}/></Link>
    </main>
  </div>
}
