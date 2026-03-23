import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CheckoutPage() {
  const { cart, clearCart } = useCart()
  const { user, token } = useAuth()
  const navigate = useNavigate()

  const [shipping, setShipping] = useState({
    name: user?.name || '',
    address: '',
    city: '',
    country: 'United States',
    phone: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = subtotal > 200 ? 60 : 0
  const tax = +(subtotal * 0.08).toFixed(2)
  const total = +(subtotal - discount + tax).toFixed(2)

  if (cart.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-dark mb-2">Your cart is empty</h1>
        <p className="text-grey mb-6">Add items to your cart before checking out.</p>
        <Link to="/products" className="inline-block bg-[#0D6EFD] text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
          Browse products
        </Link>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!shipping.address || !shipping.city) {
      return setError('Address and city are required')
    }

    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ items: cart, shipping })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to place order')

      clearCart()
      navigate(`/order-confirmation/${data.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const updateField = (field, value) => setShipping(prev => ({ ...prev, [field]: value }))

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      <nav className="text-sm text-grey mb-4 flex items-center gap-2">
        <Link to="/" className="hover:text-[#0D6EFD]">Home</Link>
        <span>›</span>
        <Link to="/cart" className="hover:text-[#0D6EFD]">Cart</Link>
        <span>›</span>
        <span className="text-dark">Checkout</span>
      </nav>

      <h1 className="text-2xl font-bold text-dark mb-5" id="checkout-title">Checkout</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Shipping Form */}
          <div className="flex-1">
            <div className="bg-white rounded-lg border border-border p-5 mb-4">
              <h2 className="text-lg font-semibold text-dark mb-4 flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#0D6EFD"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                Shipping Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">Full Name *</label>
                  <input value={shipping.name} onChange={e => updateField('name', e.target.value)} required className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">Street Address *</label>
                  <input value={shipping.address} onChange={e => updateField('address', e.target.value)} required placeholder="123 Main Street, Apt 4B" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">City *</label>
                    <input value={shipping.city} onChange={e => updateField('city', e.target.value)} required className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Country</label>
                    <select value={shipping.country} onChange={e => updateField('country', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Australia</option>
                      <option>Germany</option>
                      <option>France</option>
                      <option>Pakistan</option>
                      <option>India</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark mb-1">Phone Number</label>
                  <input value={shipping.phone} onChange={e => updateField('phone', e.target.value)} placeholder="+1 555-0100" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg border border-border p-5">
              <h2 className="text-lg font-semibold text-dark mb-4">Order Items ({cart.length})</h2>
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-contain rounded border border-border" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark truncate">{item.name}</p>
                      <p className="text-xs text-grey">Qty: {item.qty}</p>
                    </div>
                    <p className="text-sm font-bold text-dark shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-[320px] shrink-0">
            <div className="bg-white rounded-lg border border-border p-5 sticky top-5">
              <h3 className="font-semibold text-dark mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-grey">Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items):</span>
                  <span className="text-dark font-medium">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-grey">Discount:</span>
                    <span className="text-[#00B517] font-medium">- ${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-grey">Tax (8%):</span>
                  <span className="text-dark font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-grey">Shipping:</span>
                  <span className="text-[#00B517] font-medium">Free</span>
                </div>
              </div>
              <hr className="border-border mb-4" />
              <div className="flex justify-between text-lg font-bold text-dark mb-5">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                disabled={loading}
                id="place-order-btn"
                className="w-full bg-[#00B517] text-white py-3 rounded-lg text-sm font-bold hover:bg-[#00a015] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Placing order...' : `Place Order — $${total.toFixed(2)}`}
              </button>
              <div className="flex items-center gap-2 justify-center mt-4 text-xs text-grey">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#8B96A5"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z"/></svg>
                Secure 256-bit SSL encryption
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
