import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function OrderConfirmationPage() {
  const { id } = useParams()
  const { token } = useAuth()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/orders/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => setOrder(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [id, token])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-8 h-8 border-4 border-[#0D6EFD] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-20 text-center">
        <p className="text-grey text-lg">Order not found</p>
        <Link to="/" className="text-[#0D6EFD] mt-4 inline-block">Go to homepage</Link>
      </div>
    )
  }

  return (
    <div className="max-w-[700px] mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-[#00B517] rounded-full flex items-center justify-center mx-auto mb-4">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="white"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        </div>
        <h1 className="text-2xl font-bold text-dark mb-2">Order Placed Successfully!</h1>
        <p className="text-grey">Thank you for your purchase. Your order is being processed.</p>
      </div>

      <div className="bg-white rounded-lg border border-border p-5 mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-dark">Order Details</h2>
          <span className="px-3 py-1 bg-[#FFF3CD] text-[#856404] rounded-full text-xs font-medium capitalize">{order.status}</span>
        </div>
        <div className="space-y-2 text-sm mb-4">
          <div className="flex justify-between">
            <span className="text-grey">Order ID:</span>
            <span className="text-dark font-mono text-xs">{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-grey">Date:</span>
            <span className="text-dark">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-grey">Shipping to:</span>
            <span className="text-dark">{order.shipping.city}, {order.shipping.country}</span>
          </div>
        </div>

        <hr className="border-border mb-4" />

        <div className="space-y-3 mb-4">
          {order.items.map((item, i) => (
            <div key={i} className="flex gap-3 items-center">
              <img src={item.image} alt={item.name} className="w-12 h-12 object-contain rounded border border-border" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-dark truncate">{item.name}</p>
                <p className="text-xs text-grey">Qty: {item.qty}</p>
              </div>
              <p className="text-sm font-bold text-dark">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <hr className="border-border mb-4" />
        <div className="flex justify-between text-base font-bold text-dark">
          <span>Total Paid:</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/orders" className="flex-1 text-center bg-[#0D6EFD] text-white py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
          View All Orders
        </Link>
        <Link to="/products" className="flex-1 text-center border border-[#0D6EFD] text-[#0D6EFD] py-3 rounded-lg text-sm font-medium hover:bg-[#E5F1FF] transition-colors">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
