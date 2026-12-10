import { BookOpen, Bookmark, LayoutDashboard, ShieldCheck, Upload, Compass, LogOut } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import { useAuth } from '../context/AuthContext'
import type { ReactNode } from 'react'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
]

export default function Layout({ children }: { children: ReactNode }) {
  const { user, profile } = useAuth()
  const navigate = useNavigate()

  const logout = async () => { await signOut(auth); navigate('/') }

  return <div className="min-h-screen bg-slate-50">
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 border-r border-slate-200 bg-white px-5 py-6 lg:flex lg:flex-col">
      <NavLink to="/" className="mb-8 flex items-center gap-2 text-xl font-bold text-slate-900"><span className="rounded-xl bg-indigo-600 p-2 text-white"><BookOpen size={20}/></span>NotesHub</NavLink>
      <nav className="space-y-1">
        {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}><Icon size={19}/>{label}</NavLink>)}
        {profile?.role === 'admin' && <NavLink to="/admin" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600'}`}><ShieldCheck size={19}/>Admin</NavLink>}
      </nav>
      <div className="mt-auto border-t pt-5">
        <button onClick={() => navigate('/profile')} className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-slate-50">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">{profile?.name?.[0] || user?.email?.[0]?.toUpperCase() || 'S'}</div>
          <div className="min-w-0"><p className="truncate text-sm font-bold">{profile?.name || 'Student'}</p><p className="truncate text-xs text-slate-500">{user?.email}</p></div>
        </button>
        <button onClick={logout} className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600"><LogOut size={18}/>Sign out</button>
      </div>
    </aside>
    <main className="lg:ml-64"><div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div></main>
    <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-slate-200 bg-white px-2 py-2 lg:hidden">
      {links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} className={({isActive}) => `flex flex-col items-center gap-1 rounded-lg py-1 text-[10px] font-semibold ${isActive ? 'text-indigo-600' : 'text-slate-500'}`}><Icon size={21}/>{label}</NavLink>)}
    </nav>
  </div>
}
