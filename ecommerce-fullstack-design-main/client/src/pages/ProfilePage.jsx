import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function ProfilePage() {
  const { user, updateProfile, logout, isAdmin } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Sync state if user data loads slightly later
  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
    }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      await updateProfile(name, email, password)
      setMessage('Profile updated successfully')
      setPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-grey-bg min-h-screen py-8">
      <div className="max-w-[1200px] mx-auto px-4">
        <h1 className="text-2xl font-bold text-dark mb-6" id="profile-title">My Profile</h1>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-[280px] shrink-0">
            <div className="bg-white rounded-lg border border-border p-2 shadow-sm">
              <nav className="flex flex-col gap-1">
                <Link to="/profile" className="flex items-center gap-3 px-4 py-3 bg-[#E5F1FF] text-[#0D6EFD] font-medium rounded-md">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                  </svg>
                  Personal Information
                </Link>
                <Link to="/orders" className="flex items-center gap-3 px-4 py-3 text-dark hover:bg-gray-50 font-medium rounded-md transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                  My Orders
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="flex items-center gap-3 px-4 py-3 text-[#F38332] hover:bg-[#FFF3EB] font-medium rounded-md transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                    </svg>
                    Admin Panel
                  </Link>
                )}
                <button onClick={() => logout()} className="flex items-center gap-3 px-4 py-3 text-[#FA3434] hover:bg-red-50 font-medium rounded-md transition-colors text-left w-full">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                  </svg>
                  Log out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <h2 className="text-xl font-bold text-dark mb-6">Personal Information</h2>
              
              {Object.keys(error).length > 0 && typeof error === 'string' && (
                <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
                  {error}
                </div>
              )}

              {message && (
                <div className="bg-green-50 border border-green-200 text-green-600 text-sm rounded-lg px-4 py-3 mb-4">
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 max-w-[600px]">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Full Name</label>
                  <input
                    id="profile-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">Email</label>
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark mb-1.5">New Password</label>
                  <input
                    id="profile-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Leave blank to keep current password"
                    minLength={6}
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    id="profile-submit"
                    className="w-auto min-w-[150px] bg-[#0D6EFD] text-white py-2.5 px-6 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Saving...' : 'Save changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
