import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db, googleProvider } from '../firebase'
import { BookOpen, Mail } from 'lucide-react'

export default function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const isSignup = mode === 'signup'
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false)
  const navigate=useNavigate()

  const submit=async(e:FormEvent)=>{e.preventDefault();setError('');setBusy(true);try{if(isSignup){const result=await createUserWithEmailAndPassword(auth,email,password);await updateProfile(result.user,{displayName:name});await setDoc(doc(db,'users',result.user.uid),{uid:result.user.uid,name,email,college:'',course:'',semester:'',profileImage:'',role:'student',createdAt:serverTimestamp()})}else await signInWithEmailAndPassword(auth,email,password);navigate('/dashboard')}catch(e:unknown){setError(e instanceof Error?e.message:'Authentication failed')}finally{setBusy(false)}}
  const google=async()=>{setError('');try{const result=await signInWithPopup(auth,googleProvider);await setDoc(doc(db,'users',result.user.uid),{uid:result.user.uid,name:result.user.displayName||'Student',email:result.user.email||email,college:'',course:'',semester:'',profileImage:result.user.photoURL||'',role:'student',createdAt:serverTimestamp()}, {merge:true});navigate('/dashboard')}catch(e:unknown){setError(e instanceof Error?e.message:'Google sign-in failed')}}
  const reset=async()=>{if(!email){setError('Enter your email first.');return}try{await sendPasswordResetEmail(auth,email);setError('Password reset email sent.')}catch(e:unknown){setError(e instanceof Error?e.message:'Could not send reset email')}}

  return <div className="grid min-h-screen place-items-center bg-slate-50 px-4"><div className="w-full max-w-md rounded-3xl border bg-white p-7 shadow-soft"><Link to="/" className="mb-7 flex items-center gap-2 text-xl font-bold"><span className="rounded-xl bg-indigo-600 p-2 text-white"><BookOpen size={20}/></span>NotesHub</Link><h1 className="text-2xl font-black">{isSignup?'Create your account':'Welcome back'}</h1><p className="mt-1 text-sm text-slate-500">{isSignup?'Join the student knowledge community':'Sign in to continue to NotesHub'}</p>
    <form onSubmit={submit} className="mt-6 space-y-4">{isSignup&&<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border px-4 py-3 outline-none focus:border-indigo-500"/>}<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border px-4 py-3 outline-none focus:border-indigo-500"/><input required type="password" minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full rounded-xl border px-4 py-3 outline-none focus:border-indigo-500"/> {!isSignup&&<button type="button" onClick={reset} className="text-sm font-semibold text-indigo-600">Forgot password?</button>}<button disabled={busy} className="w-full rounded-xl bg-indigo-600 py-3 font-bold text-white disabled:opacity-60">{busy?'Please wait…':isSignup?'Create account':'Sign in'}</button></form>
    {error&&<p className="mt-4 rounded-xl bg-slate-100 p-3 text-sm text-slate-700">{error}</p>}<button onClick={google} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border py-3 font-bold"><Mail size={18}/>Continue with Google</button><p className="mt-5 text-center text-sm text-slate-500">{isSignup?'Already have an account?':'New to NotesHub?'} <Link className="font-bold text-indigo-600" to={isSignup?'\/login':'\/signup'}>{isSignup?'Log in':'Create account'}</Link></p>
  </div></div>
}
