import { Bookmark, Download, FileText, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Material } from '../types'

export default function MaterialCard({ material }: { material: Material }) {
  return <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
    <div className="mb-4 flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><FileText size={24}/></span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">{material.category}</span></div>
    <Link to={`/materials/${material.id}`} className="block"><h3 className="line-clamp-2 text-base font-bold text-slate-900 group-hover:text-indigo-700">{material.title}</h3></Link>
    <p className="mt-2 text-sm text-slate-500">{material.subject} · Semester {material.semester}</p>
    <div className="mt-5 flex items-center justify-between border-t pt-4 text-xs text-slate-500"><span>by {material.uploaderName}</span><div className="flex gap-3"><span className="flex items-center gap-1"><Heart size={14}/>{material.likes || 0}</span><span className="flex items-center gap-1"><Download size={14}/>{material.downloads || 0}</span></div></div>
  </article>
}
