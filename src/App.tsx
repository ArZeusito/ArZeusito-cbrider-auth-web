import { Routes, Route, Navigate } from 'react-router-dom'
import DesktopCallbackPage from './pages/DesktopCallbackPage'

export default function App() {
  return (
    <Routes>
      <Route path="/auth/desktop-callback" element={<DesktopCallbackPage />} />
      <Route path="*" element={<Navigate to="/auth/desktop-callback" replace />} />
    </Routes>
  )
}
