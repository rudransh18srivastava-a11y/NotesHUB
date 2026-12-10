import { Plus, TrendingUp, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useMaterials } from '../hooks/useMaterials'
import MaterialCard from '../components/MaterialCard'

export default function Dashboard() {
  const { profile } = useAuth()
  const { materials, loading } = useMaterials()

  return <div>
    <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-blue-500 p-6 text-white sm:p-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div><p className="text-sm text-indigo-100">Welcome back</p><h1 className="mt-1 text-3xl font-black">{profile?.name || 'Student'} 👋</h1><p className="mt-2 text-sm text-indigo-100">Ready to discover something new?</p></div>
        <Link to="/upload" className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-indigo-700"><Plus size={19}/>Upload material</Link>
      </div>
    </section>
    <section className="mt-8">
      <div className="mb-4 flex items-center gap-2"><Clock size={20} className="text-indigo-600"/><h2 className="text-xl font-black">Recent uploads</h2></div>
      {loading ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{[1,2,3].map(x => <div key={x} className="h-52 animate-pulse rounded-2xl bg-slate-200"/> )}</div>
      : materials.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{materials.slice(0,6).map(material => <MaterialCard key={material.id} material={material}/>)}</div>
      : <div className="rounded-2xl border border-dashed p-12 text-center"><TrendingUp className="mx-auto text-slate-300"/><h3 className="mt-3 font-bold">No resources yet</h3><p className="mt-1 text-sm text-slate-500">Be the first to upload study material.</p></div>}
    </section>
  </div>
}
