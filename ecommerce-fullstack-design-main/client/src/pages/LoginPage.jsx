import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(from)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="bg-white rounded-xl border border-border p-8 shadow-sm">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-[#127FFF] to-[#0D6EFD] rounded-lg flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M20 8h-3V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z"/>
              </svg>
            </div>
            <span className="text-[#0D6EFD] text-2xl font-semibold">USMart</span>
          </div>

          <h1 className="text-xl font-bold text-dark text-center mb-2">Sign in</h1>
          <p className="text-sm text-grey text-center mb-6">Sign in to your account to continue</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark mb-1.5">Email</label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark mb-1.5">Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              id="login-submit"
              className="w-full bg-[#0D6EFD] text-white py-3 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="text-sm text-grey text-center mt-6">
            Don't have an account?{' '}
            <Link to="/register" state={{ from: location.state?.from }} className="text-[#0D6EFD] font-medium hover:underline">
              Create account
            </Link>
          </p>

          <div className="mt-4 p-3 bg-[#F7F8FA] rounded-lg text-xs text-grey">
            <p className="font-medium text-dark mb-1">Demo Accounts:</p>
            <p>Admin: admin@shop.com / admin123</p>
            <p>User: user@shop.com / user123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
