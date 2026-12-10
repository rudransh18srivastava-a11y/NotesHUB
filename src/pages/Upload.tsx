import { useState, type FormEvent } from 'react'
import { UploadCloud } from 'lucide-react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage'
import { db, storage } from '../firebase'
import { useAuth } from '../context/AuthContext'

export default function UploadPage() {
  const { user, profile } = useAuth()
  const [file, setFile] = useState<File | null>(null)
  const [form, setForm] = useState({ title: '', description: '', subject: '', semester: '', unit: '', category: 'Notes', tags: '' })
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (!file) { setError('Please select a PDF.'); return }
    if (file.type !== 'application/pdf') { setError('Only PDF documents are allowed.'); return }
    if (file.size > 20 * 1024 * 1024) { setError('The PDF must be smaller than 20 MB.'); return }
    if (!user) { setError('You must be signed in.'); return }

    const path = `materials/${user.uid}/${Date.now()}-${file.name}`
    const task = uploadBytesResumable(ref(storage, path), file, { contentType: 'application/pdf' })
    task.on('state_changed', snapshot => setProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)),
      () => setError('Upload failed. Check your connection and Firebase Storage rules.'),
      async () => {
        try {
          const fileUrl = await getDownloadURL(task.snapshot.ref)
          await addDoc(collection(db, 'materials'), {
            ...form,
            tags: form.tags.split(',').map(tag => tag.trim()).filter(Boolean),
            fileUrl,
            fileName: file.name,
            uploaderId: user.uid,
            uploaderName: profile?.name || user.displayName || 'Student',
            downloads: 0,
            likes: 0,
            status: 'pending',
            createdAt: serverTimestamp(),
          })
          setSuccess('Material submitted successfully.')
          setFile(null)
          setForm({ title: '', description: '', subject: '', semester: '', unit: '', category: 'Notes', tags: '' })
          setProgress(0)
        } catch {
          setError('Upload completed, but metadata could not be saved.')
        }
      })
  }

  const set = (key: keyof typeof form, value: string) => setForm(valueMap => ({ ...valueMap, [key]: value }))

  return <div className="mx-auto max-w-3xl"><h1 className="text-3xl font-black">Upload material</h1><p className="mt-1 text-slate-500">Share a useful resource with students.</p>
    <form onSubmit={submit} className="mt-6 space-y-5 rounded-3xl border bg-white p-5 shadow-sm sm:p-7">
      <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed p-8 text-center hover:border-indigo-400"><UploadCloud className="text-indigo-600"/><span className="mt-3 font-bold">Choose a PDF</span><span className="mt-1 text-xs text-slate-500">Maximum size: 20 MB</span><input type="file" accept="application/pdf,.pdf" onChange={event => setFile(event.target.files?.[0] || null)} className="mt-4 max-w-full text-sm" /></label>
      {file && <p className="text-sm font-semibold text-indigo-700">Selected: {file.name}</p>}
      <div className="grid gap-4 sm:grid-cols-2"><input required value={form.title} onChange={event => set('title', event.target.value)} placeholder="Title" className="sm:col-span-2 rounded-xl border px-4 py-3"/><textarea required value={form.description} onChange={event => set('description', event.target.value)} placeholder="Description" rows={4} className="sm:col-span-2 rounded-xl border px-4 py-3"/><input required value={form.subject} onChange={event => set('subject', event.target.value)} placeholder="Subject" className="rounded-xl border px-4 py-3"/><select value={form.semester} onChange={event => set('semester', event.target.value)} required className="rounded-xl border px-4 py-3"><option value="">Semester</option>{[1,2,3,4,5,6,7,8].map(number => <option key={number} value={number}>{number}</option>)}</select><input value={form.unit} onChange={event => set('unit', event.target.value)} placeholder="Unit (optional)" className="rounded-xl border px-4 py-3"/><select value={form.category} onChange={event => set('category', event.target.value)} className="rounded-xl border px-4 py-3">{['Notes','Question Paper','Assignment','Study Material'].map(category => <option key={category}>{category}</option>)}</select><input value={form.tags} onChange={event => set('tags', event.target.value)} placeholder="Tags, separated by commas" className="sm:col-span-2 rounded-xl border px-4 py-3" /></div>
      {progress > 0 && <div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-indigo-600 transition-all" style={{ width: `${progress}%` }}/></div><p className="mt-2 text-sm text-slate-500">Uploading: {progress}%</p></div>}
      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{success && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{success}</p>}<button className="w-full rounded-xl bg-indigo-600 py-3 font-bold text-white">Submit material</button>
    </form>
  </div>
}
