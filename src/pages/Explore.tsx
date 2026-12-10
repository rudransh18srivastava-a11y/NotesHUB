import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useMaterials } from '../hooks/useMaterials'
import MaterialCard from '../components/MaterialCard'

export default function Explore() {
  const [subject, setSubject] = useState('')
  const [semester, setSemester] = useState('')
  const [category, setCategory] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('latest')
  const { materials, loading } = useMaterials({ subject, semester, category })

  const filtered = useMemo(() => {
    const needle = search.toLowerCase()
    const result = materials.filter(m =>
      m.title.toLowerCase().includes(needle) ||
      m.subject.toLowerCase().includes(needle) ||
      m.tags?.some(tag => tag.toLowerCase().includes(needle)),
    )
    return [...result].sort((a, b) => sort === 'popular' ? (b.downloads || 0) - (a.downloads || 0) : 0)
  }, [materials, search, sort])

  return <div>
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p className="text-sm font-semibold text-indigo-600">Resource library</p><h1 className="text-3xl font-black">Explore materials</h1></div>
      <div className="relative w-full sm:w-80"><Search className="absolute left-3 top-3 text-slate-400" size={19}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search title or subject" className="w-full rounded-xl border bg-white py-3 pl-10 pr-3 outline-none focus:border-indigo-500"/></div>
    </div>
    <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border bg-white p-3 md:grid-cols-4">
      <select value={subject} onChange={e => setSubject(e.target.value)} className="rounded-lg border px-3 py-2"><option value="">All subjects</option>{['Computer Science','Mathematics','Physics','Chemistry','Business'].map(x => <option key={x}>{x}</option>)}</select>
      <select value={semester} onChange={e => setSemester(e.target.value)} className="rounded-lg border px-3 py-2"><option value="">All semesters</option>{[1,2,3,4,5,6,7,8].map(x => <option key={x} value={x}>Semester {x}</option>)}</select>
      <select value={category} onChange={e => setCategory(e.target.value)} className="rounded-lg border px-3 py-2"><option value="">All types</option>{['Notes','Question Paper','Assignment','Study Material'].map(x => <option key={x}>{x}</option>)}</select>
      <select value={sort} onChange={e => setSort(e.target.value)} className="rounded-lg border px-3 py-2"><option value="latest">Latest</option><option value="popular">Most popular</option></select>
    </div>
    {loading ? <p className="mt-8 text-slate-500">Loading materials…</p>
    : filtered.length ? <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map(m => <MaterialCard key={m.id} material={m}/>)}</div>
    : <div className="mt-8 rounded-2xl border border-dashed py-16 text-center"><Search className="mx-auto text-slate-300"/><h3 className="mt-3 font-bold">No matching materials</h3><p className="mt-1 text-sm text-slate-500">Try changing your filters.</p></div>}
  </div>
}
