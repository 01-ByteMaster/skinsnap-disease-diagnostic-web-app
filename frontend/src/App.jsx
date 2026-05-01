import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ProtectedRoute from './components/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import AuthScreen from './pages/AuthScreen'
import Dashboard from './pages/Dashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import AnalysisResult from './pages/AnalysisResult'
import RiskGuide from './pages/RiskGuide'
import NewScan from './pages/NewScan'

function App() {
  return (
    <div className="min-h-screen text-slate-800 font-sans selection:bg-brand-primary/20 selection:text-brand-primary bg-brand-secondary">
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthScreen />} />

        {/* Patient Routes */}
        <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><Dashboard /></ProtectedRoute>} />
        <Route path="/patient/scan" element={<ProtectedRoute allowedRoles={['patient']}><NewScan /></ProtectedRoute>} />

        {/* Doctor Routes */}
        <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />

        {/* Shared Dashboard Routes */}
        <Route path="/patient/analysis" element={<ProtectedRoute allowedRoles={['patient']}><AnalysisResult /></ProtectedRoute>} />
        <Route path="/guide" element={<ProtectedRoute><RiskGuide /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
