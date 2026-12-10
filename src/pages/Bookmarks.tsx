import { useEffect, useState } from 'react'
import { collection, deleteDoc, doc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../firebase'
import { useAuth } from '../context/AuthContext'
import type { Material } from '../types'

export default function Bookmarks() {
  const { user } = useAuth()
  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const load = async () => {
      const bookmarkQuery = query(collection(db, 'bookmarks'), where('userId', '==', user.uid))
      const bookmarks = await getDocs(bookmarkQuery)
      const records = await Promise.all(bookmarks.docs.map(async bookmark => {
        const materialId = bookmark.data().materialId as string
        const { getDoc } = await import('firebase/firestore')
        const snapshot = await getDoc(doc(db, 'materials', materialId))
        return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } as Material : null
      }))
      setMaterials(records.filter((item): item is Material => item !== null))
      setLoading(false)
    }
    load()
  }, [user])

  if (loading) return <p className="text-slate-500">Loading bookmarks…</p>
  return <div><h1 className="text-3xl font-black">Bookmarks</h1>{materials.length ? <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{materials.map(material => <div key={material.id} className="rounded-2xl border bg-white p-5"><h2 className="font-bold">{material.title}</h2><p className="mt-1 text-sm text-slate-500">{material.subject}</p><div className="mt-4 flex gap-2"><a href={`/materials/${material.id}`} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-bold text-white">Open</a></div></div>)}</div> : <div className="mt-8 rounded-2xl border border-dashed py-16 text-center"><h3 className="font-bold">No bookmarks yet</h3><p className="mt-1 text-sm text-slate-500">Save resources from their detail pages.</p></div>}</div>
}
