import { useEffect, useState } from 'react'
import { collection, limit, onSnapshot, orderBy, query, where } from 'firebase/firestore'
import { db } from '../firebase'
import type { Material } from '../types'

export function useMaterials(filters?: { subject?: string; semester?: string; category?: string }) {
  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const constraints: Parameters<typeof query>[1][] = [orderBy('createdAt', 'desc'), where('status', '==', 'approved'), limit(50)]
    if (filters?.subject) constraints.splice(1, 0, where('subject', '==', filters.subject))
    if (filters?.semester) constraints.splice(2, 0, where('semester', '==', filters.semester))
    if (filters?.category) constraints.splice(3, 0, where('category', '==', filters.category))

    const unsubscribe = onSnapshot(query(collection(db, 'materials'), ...constraints),
      snapshot => {
        setMaterials(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Material)))
        setLoading(false)
      },
      () => setLoading(false)
    )
    return unsubscribe
  }, [filters?.subject, filters?.semester, filters?.category])

  return { materials, loading }
}
