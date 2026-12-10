import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { collection, deleteDoc, doc, getCountFromServer, getDocs, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import type { Material } from '../types'

export default function Admin() {
  const { profile } = useAuth()
  const [materials, setMaterials] = useState<Material[]>([])
  const [stats, setStats] = useState({ users: 0, materials: 0, reports: 0 })

  useEffect(() => {
    if (profile?.role !== 'admin') return
    getDocs(collection(db, 'materials')).then(snapshot => setMaterials(snapshot.docs.map(item => ({ id: item.id, ...item.data() } as Material))))
    Promise.all([getCountFromServer(collection(db, 'users')), getCountFromServer(collection(db, 'materials')), getCountFromServer(collection(db, 'reports'))]).then(([users, materialsCount, reports]) => setStats({ users: users.data().count, materials: materialsCount.data().count, reports: reports.data().count }))
  }, [profile])

  if (profile?.role !== 'admin') return <Navigate to="/dashboard" replace />

  const remove = async (id: string) => { await deleteDoc(doc(db, 'materials', id)); setMaterials(items => items.filter(item => item.id !== id)) }
  const moderate = async (id: string, status: 'approved' | 'rejected') => { await updateDoc(doc(db, 'materials', id), { status }); setMaterials(items => items.map(item => item.id === id ? { ...item, status } : item)) }

  return <div><h1 className="text-3xl font-black">Admin dashboard</h1><div className="mt-6 grid gap-4 sm:grid-cols-3">{[['Users',stats.users],['Materials',stats.materials],['Reports',stats.reports]].map(([label,value]) => <div key={String(label)} className="rounded-2xl border bg-white p-5"><p className="text-sm text-slate-500">{label}</p><p className="mt-1 text-3xl font-black">{value}</p></div>)}</div><section className="mt-8"><h2 className="text-xl font-bold">Uploaded materials</h2><div className="mt-4 space-y-3">{materials.map(material => <div key={material.id} className="flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold">{material.title}</p><p className="text-sm text-slate-500">{material.subject} · {material.status}</p></div><div className="flex gap-2"><button onClick={() => moderate(material.id,'approved')} className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">Approve</button><button onClick={() => moderate(material.id,'rejected')} className="rounded-lg bg-amber-50 px-3 py-2 text-sm font-bold text-amber-700">Reject</button><button onClick={() => remove(material.id)} className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700">Remove</button></div></div>)}</div></section></div>
}
