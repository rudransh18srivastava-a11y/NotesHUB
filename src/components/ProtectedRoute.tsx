import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Layout from './Layout'

export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="grid min-h-screen place-items-center text-indigo-600">Loading NotesHub…</div>
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  return <Layout><Outlet /></Layout>
}
