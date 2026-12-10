import { useState, type FormEvent } from 'react'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { db } from '../firebase'

export default function Profile() {
  const { user, profile } = useAuth()
  const [form, setForm] = useState({ name: profile?.name || user?.displayName || '', college: profile?.college || '', course: profile?.course || '', semester: profile?.semester || '' })
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!user) return
    setSaving(true)
    await setDoc(doc(db, 'users', user.uid), { ...form, uid: user.uid, email: user.email, role: profile?.role || 'student', profileImage: profile?.profileImage || '', createdAt: profile?.createdAt || serverTimestamp() }, { merge: true })
    setMessage('Profile saved successfully.')
    setSaving(false)
  }

  return <div className="mx-auto max-w-2xl"><h1 className="text-3xl font-black">My profile</h1><form onSubmit={save} className="mt-6 space-y-4 rounded-3xl border bg-white p-6"><div className="grid h-20 w-20 place-items-center rounded-full bg-indigo-100 text-2xl font-black text-indigo-700">{form.name?.[0]?.toUpperCase() || 'S'}</div><input required value={form.name} onChange={event => setForm(value => ({ ...value, name: event.target.value }))} placeholder="Full name" className="w-full rounded-xl border px-4 py-3"/><input value={form.college} onChange={event => setForm(value => ({ ...value, college: event.target.value }))} placeholder="College" className="w-full rounded-xl border px-4 py-3"/><input value={form.course} onChange={event => setForm(value => ({ ...value, course: event.target.value }))} placeholder="Course" className="w-full rounded-xl border px-4 py-3"/><select value={form.semester} onChange={event => setForm(value => ({ ...value, semester: event.target.value }))} className="w-full rounded-xl border px-4 py-3"><option value="">Semester</option>{[1,2,3,4,5,6,7,8].map(number => <option key={number} value={number}>{number}</option>)}</select>{message && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}<button disabled={saving} className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white">{saving ? 'Saving…' : 'Save profile'}</button></form></div>
}
