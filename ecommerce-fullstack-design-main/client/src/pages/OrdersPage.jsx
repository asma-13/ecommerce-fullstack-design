import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const statusColors = {
  pending: 'bg-[#FFF3CD] text-[#856404]',
  shipped: 'bg-[#CCE5FF] text-[#004085]',
  delivered: 'bg-[#D4EDDA] text-[#155724]',
  cancelled: 'bg-[#F8D7DA] text-[#721C24]'
}

export default function OrdersPage() {
  const { token } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/orders', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => setOrders(Array.isArray(data) ? data : []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [token])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-8 h-8 border-4 border-[#0D6EFD] border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-3 text-grey text-sm">Loading orders...</span>
      </div>
    )
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      <h1 className="text-2xl font-bold text-dark mb-5" id="orders-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-xl font-bold text-dark mb-2">No orders yet</h2>
          <p className="text-grey mb-6">When you place an order, it will appear here.</p>
          <Link to="/products" className="inline-block bg-[#0D6EFD] text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-lg border border-border overflow-hidden">
              {/* Order Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-3 bg-[#F7F8FA] border-b border-border gap-2">
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div>
                    <span className="text-grey">Order </span>
                    <span className="font-mono text-xs text-dark">{order.id.slice(0, 8)}…</span>
                  </div>
                  <div>
                    <span className="text-grey">Date: </span>
                    <span className="text-dark">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div>
                    <span className="text-grey">Total: </span>
                    <span className="text-dark font-bold">${order.total.toFixed(2)}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusColors[order.status] || statusColors.pending}`}>
                  {order.status}
                </span>
              </div>

              {/* Order Items */}
              <div className="p-5">
                <div className="space-y-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex gap-3 items-center">
                      <img src={item.image} alt={item.name} className="w-14 h-14 object-contain rounded border border-border shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-dark truncate">{item.name}</p>
                        <p className="text-xs text-grey">Qty: {item.qty} × ${item.price.toFixed(2)}</p>
                      </div>
                      <p className="text-sm font-bold text-dark shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-4 pt-3 border-t border-border">
                  <div className="text-sm text-grey">
                    Ships to: {order.shipping.city}, {order.shipping.country}
                  </div>
                  <Link
                    to={`/order-confirmation/${order.id}`}
                    className="text-sm text-[#0D6EFD] font-medium hover:underline"
                  >
                    View details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
