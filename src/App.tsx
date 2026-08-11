import { Routes, Route, Navigate } from 'react-router-dom'
import VerifyEmailPage from './pages/VerifyEmailPage'
import DesktopCallbackPage from './pages/DesktopCallbackPage'

export default function App() {
  return (
    <Routes>
      <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
      <Route path="/auth/desktop-callback" element={<DesktopCallbackPage />} />
      <Route path="*" element={<Navigate to="/auth/verify-email" replace />} />
    </Routes>
  )
}
