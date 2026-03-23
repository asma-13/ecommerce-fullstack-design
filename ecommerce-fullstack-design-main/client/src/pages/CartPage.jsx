import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = subtotal > 200 ? 60 : 0
  const tax = +(subtotal * 0.08).toFixed(2)
  const total = subtotal - discount + tax

  if (cart.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-dark mb-2">Your cart is empty</h1>
        <p className="text-grey mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="inline-block bg-[#0D6EFD] text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
          Start shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      <h1 className="text-2xl font-bold text-dark mb-5" id="cart-title">My cart ({cart.length})</h1>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* ===== CART ITEMS ===== */}
        <div className="flex-1 space-y-3">
          {cart.map((item) => (
            <div key={item.id} className="bg-white rounded-lg border border-border p-4" id={`cart-item-${item.id}`}>
              <div className="flex gap-4">
                {/* Image */}
                <Link to={`/product/${item.id}`} className="w-[80px] h-[80px] rounded-md border border-border overflow-hidden shrink-0 bg-white flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                </Link>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.id}`} className="text-sm font-medium text-dark hover:text-[#0D6EFD]">{item.name}</Link>
                      <p className="text-[13px] text-[#8B96A5] mt-1.5 leading-relaxed">
                        {item.size && <span>Size: {item.size}, </span>}
                        {item.color && <span>Color: {item.color}, </span>}
                        {item.material && <span>Material: {item.material}</span>}
                        {item.seller && <span className="block mt-0.5">Seller: {item.seller}</span>}
                        {!item.size && !item.color && (
                           <>Category: {item.category || 'General'} {item.brand ? `• ${item.brand}` : ''}</>
                        )}
                      </p>
                    </div>
                    <p className="text-base font-bold text-dark shrink-0">${(item.price * item.qty).toFixed(2)}</p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="px-3 py-1.5 rounded border border-border text-[#FA3434] text-[13px] font-medium hover:bg-red-50 transition-colors bg-white shadow-sm"
                      >
                        Remove
                      </button>
                      <button
                        className="px-3 py-1.5 rounded border border-border text-[#0D6EFD] text-[13px] font-medium hover:bg-[#E5F1FF] transition-colors bg-white shadow-sm"
                      >
                        Save for later
                      </button>
                    </div>

                    {/* Desktop qty */}
                    <div className="hidden sm:block">
                      <select
                        value={item.qty}
                        onChange={(e) => updateQty(item.id, e.target.value)}
                        className="border border-border rounded-md px-3 py-1.5 text-sm outline-none"
                      >
                        {Array.from({ length: 20 }, (_, i) => i + 1).map(n => (
                          <option key={n} value={n}>Qty: {n}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Mobile qty */}
                  <div className="sm:hidden flex items-center gap-3 mt-3">
                    <button
                      onClick={() => updateQty(item.id, Math.max(1, item.qty - 1))}
                      className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-dark hover:bg-grey-light transition-colors"
                    >−</button>
                    <span className="text-sm font-medium w-8 text-center">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-dark hover:bg-grey-light transition-colors"
                    >+</button>
                    <span className="text-sm font-bold text-dark ml-auto">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 bg-[#0D6EFD] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
              id="back-to-shop-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
              Back to shop
            </Link>
            <button
              onClick={clearCart}
              className="border border-border text-[#FA3434] px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
            >
              Remove all
            </button>
          </div>
        </div>

        {/* ===== ORDER SUMMARY & COUPON ===== */}
        <div className="lg:w-[280px] shrink-0" id="order-summary">
          {/* Coupon Box */}
          <div className="bg-white rounded-lg border border-border p-4 mb-4">
            <h3 className="text-[15px] font-medium text-dark mb-2">Have a coupon?</h3>
            <div className="flex border border-border rounded-lg overflow-hidden h-[40px]">
              <input type="text" placeholder="Add coupon" className="flex-1 px-3 text-[15px] outline-none" />
              <button className="border-l border-border px-4 text-[15px] font-medium text-[#0D6EFD] hover:bg-light transition-colors">
                Apply
              </button>
            </div>
          </div>

          {/* Desktop Summary */}
          <div className="hidden lg:block bg-white rounded-lg border border-border p-4 sticky top-5">
            <div className="space-y-3 text-[15px] mb-4">
              <div className="flex justify-between">
                <span className="text-grey">Subtotal:</span>
                <span className="text-dark font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-grey">Discount:</span>
                <span className="text-[#FA3434] font-medium">- ${discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-grey">Tax:</span>
                <span className="text-[#00B517] font-medium">+ ${tax.toFixed(2)}</span>
              </div>
            </div>
            <hr className="border-border mb-4" />
            <div className="flex justify-between text-base font-bold text-dark mb-5">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => user ? navigate('/checkout') : navigate('/login')}
              className="w-full bg-[#00B517] text-white py-3 rounded-lg text-sm font-bold hover:bg-[#00a015] transition-colors mb-4"
              id="checkout-btn"
            >
              Checkout
            </button>
            
            {/* Payment Icons */}
            <div className="flex justify-center flex-wrap gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Visa.svg/1200px-Visa.svg.png" alt="Visa" className="h-[20px] object-contain border border-border rounded px-1" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-[20px] object-contain border border-border rounded px-1" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png" alt="Paypal" className="h-[20px] object-contain border border-border rounded px-1" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Apple_Pay_logo.svg/1024px-Apple_Pay_logo.svg.png" alt="Apple Pay" className="h-[20px] object-contain border border-border rounded px-1 bg-dark" />
            </div>
          </div>

          {/* Mobile Sticky Checkout */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 flex items-center justify-between z-50 shadow-lg">
            <div>
              <p className="text-xs text-grey">Total:</p>
              <p className="text-lg font-bold text-dark">${total.toFixed(2)}</p>
            </div>
            <button
              onClick={() => user ? navigate('/checkout') : navigate('/login')}
              className="bg-[#00B517] text-white px-8 py-3 rounded-lg text-sm font-bold hover:bg-[#00a015] transition-colors"
            >
              Checkout ({cart.length})
            </button>
          </div>
        </div>
      </div>

      {/* ===== TRUST BADGES ===== */}
      <div className="flex flex-col sm:flex-row gap-4 mt-6 mb-16 lg:mb-6">
        {[
          { icon: '🔒', title: 'Secure payment', desc: 'Your data is protected' },
          { icon: '💬', title: 'Customer support', desc: '24/7 available for help' },
          { icon: '🚚', title: 'Free delivery', desc: 'On orders over $200' }
        ].map((badge, i) => (
          <div key={i} className="flex items-center gap-3 flex-1">
            <div className="w-12 h-12 bg-[#EFF2F4] rounded-full flex items-center justify-center text-xl shrink-0">
              {badge.icon}
            </div>
            <div>
              <p className="text-sm font-medium text-grey">{badge.title}</p>
              <p className="text-xs text-grey">{badge.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
