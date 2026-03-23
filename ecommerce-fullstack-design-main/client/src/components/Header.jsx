import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const { user, isAdmin, logout } = useAuth()
  const { cartCount } = useCart()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`)
      setSearchTerm('')
    }
  }

  return (
    <header className="bg-white">
      {/* Top Header */}
      <div className="border-b border-border">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center justify-between gap-4">
          
          {/* Mobile hamburger */}
          <button id="menu-toggle" className="md:hidden text-dark" onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0" id="brand-logo">
            <div className="w-9 h-9 bg-[#0D6EFD] rounded flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3z"/>
              </svg>
            </div>
            <span className="text-[#8CB7F5] text-[28px] font-bold tracking-tight hidden sm:block">Brand</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-[660px] mx-4">
            <div className="flex w-full border-2 border-[#0D6EFD] rounded-lg overflow-hidden h-[40px]">
              <input
                id="search-input"
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 text-[15px] outline-none bg-white font-medium text-dark placeholder-grey"
              />
              <div className="border-l border-[#0D6EFD] bg-white flex items-center px-1">
                <select className="text-[15px] bg-transparent outline-none text-dark cursor-pointer font-medium px-2 h-full">
                  <option>All category</option>
                  <option>Electronics</option>
                  <option>Clothing</option>
                </select>
              </div>
              <button type="submit" id="search-btn" className="bg-[#0D6EFD] text-white px-7 text-[15px] font-medium hover:bg-primary-dark transition-colors">
                Search
              </button>
            </div>
          </form>

          {/* Right icons */}
          <div className="flex items-center gap-6 ml-auto">
            {/* Profile */}
            <Link to="/profile" className="flex flex-col items-center text-[#8B96A5] hover:text-[#0D6EFD] transition-colors" id="profile-link">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
              </svg>
              <span className="text-xs mt-1 font-medium hidden md:block">Profile</span>
            </Link>
            
            {/* Message */}
            <Link to="/messages" className="hidden md:flex flex-col items-center text-[#8B96A5] hover:text-[#0D6EFD] transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12zM7 9h10v2H7zm0-3h10v2H7z"/>
              </svg>
              <span className="text-xs mt-1 font-medium">Message</span>
            </Link>

            {/* Orders */}
            <Link to="/orders" className="flex flex-col items-center text-[#8B96A5] hover:text-[#0D6EFD] transition-colors" id="orders-link">
              {/* Figma uses heart icon for "Orders" in that screenshot, wait! The third icon is a Heart in the second screenshot, but in the first it says Orders under a Heart icon. Yes, the Heart is used for Orders in Figma. */}
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <span className="text-xs mt-1 font-medium hidden md:block">Orders</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative flex flex-col items-center text-[#8B96A5] hover:text-[#0D6EFD] transition-colors" id="cart-link">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#FA3434] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="text-xs mt-1 font-medium hidden md:block">My cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Secondary Nav */}
      <div className="border-b border-border hidden md:block">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between h-[56px] text-dark font-medium text-[15px]">
          {/* Left Links */}
          <div className="flex items-center gap-6">
            <Link to="/products" className="flex items-center gap-2 cursor-pointer font-semibold hover:text-[#0D6EFD]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
              All category
            </Link>
            <Link to="/products" className="hover:text-[#0D6EFD]">Hot offers</Link>
            <Link to="/products?category=Gift boxes" className="hover:text-[#0D6EFD]">Gift boxes</Link>
            <Link to="/products?category=Projects" className="hover:text-[#0D6EFD]">Projects</Link>
            <Link to="/products?category=Menu item" className="hover:text-[#0D6EFD]">Menu item</Link>
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#0D6EFD]">
              Help 
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
          </div>

          {/* Right Links */}
          <div className="flex items-center gap-7">
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#0D6EFD]">
              English, USD
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-[#0D6EFD]">
              Ship to 
              <img src="https://flagcdn.com/w20/de.png" alt="Germany" className="w-[20px] h-auto" />
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search/Nav remain simplified */}
      <form onSubmit={handleSearch} className="md:hidden px-4 py-3 border-b border-border">
        <div className="flex border border-border rounded-lg overflow-hidden h-[40px]">
          <span className="flex items-center px-3 text-grey">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 text-sm outline-none"
          />
        </div>
      </form>

      {menuOpen && (
        <nav className="md:hidden bg-light overflow-hidden">
          <div className="flex flex-col gap-1 p-4 text-[15px] font-medium border-b border-border">
            <Link to="/products" className="py-2 hover:text-[#0D6EFD]" onClick={() => setMenuOpen(false)}>All category</Link>
            <Link to="/products" className="py-2 hover:text-[#0D6EFD]" onClick={() => setMenuOpen(false)}>Hot offers</Link>
            <Link to="/products?category=Gift boxes" className="py-2 hover:text-[#0D6EFD]" onClick={() => setMenuOpen(false)}>Gift boxes</Link>
            {user ? (
               <button onClick={() => { logout(); setMenuOpen(false) }} className="text-[#FA3434] py-2 text-left">Logout</button>
            ) : null}
          </div>
        </nav>
      )}
    </header>
  )
}
