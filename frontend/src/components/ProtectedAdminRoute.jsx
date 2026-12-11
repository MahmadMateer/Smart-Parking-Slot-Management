import { Navigate, Outlet } from 'react-router-dom'

function ProtectedAdminRoute() {
  const token = localStorage.getItem('token')
  const admin = localStorage.getItem('admin')

  if (!token || !admin) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedAdminRoute