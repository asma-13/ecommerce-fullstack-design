import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchProduct, fetchProducts } from '../api'
import { useCart } from '../context/CartContext'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('description')
  const [selectedImage, setSelectedImage] = useState(0)
  const [addedToCart, setAddedToCart] = useState(false)
  const tabs = ['Description', 'Reviews', 'Shipping', 'About seller']

  const handleAddToCart = () => {
    addToCart(product)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  useEffect(() => {
    setLoading(true)
    setError(null)
    setSelectedImage(0)

    fetchProduct(id)
      .then(data => {
        setProduct(data)
        // Fetch related products from same category
        return fetchProducts(data.category)
      })
      .then(related => {
        setRelatedProducts(related.filter(p => p.id !== id).slice(0, 5))
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="w-8 h-8 border-4 border-[#0D6EFD] border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-3 text-grey text-sm">Loading product...</span>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 py-20 text-center">
        <p className="text-grey text-lg mb-4">{error || 'Product not found'}</p>
        <Link to="/products" className="text-[#0D6EFD]">← Back to products</Link>
      </div>
    )
  }

  const p = product
  const images = [p.image, p.image, p.image] // Multiple views of the same product

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      {/* Breadcrumbs */}
      <nav className="text-sm text-grey mb-4 flex items-center gap-2">
        <Link to="/" className="hover:text-[#0D6EFD]">Home</Link>
        <span>›</span>
        <Link to="/products" className="hover:text-[#0D6EFD]">Products</Link>
        <span>›</span>
        <Link to={`/products?search=${p.category}`} className="hover:text-[#0D6EFD] capitalize">{p.category}</Link>
        <span>›</span>
        <span className="text-dark line-clamp-1">{p.name}</span>
      </nav>

      {/* ===== PRODUCT MAIN ===== */}
      <div className="bg-white rounded-lg border border-border p-5 mb-5">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Image Gallery */}
          <div className="lg:w-[380px] shrink-0">
            <div className="border border-border rounded-lg p-4 flex items-center justify-center aspect-square mb-3 bg-white overflow-hidden">
              <img src={images[selectedImage]} alt={p.name} className="max-h-full max-w-full object-contain" id="main-product-image" />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-[56px] h-[56px] rounded-md border p-1 flex items-center justify-center shrink-0 transition-colors ${
                    selectedImage === i ? 'border-[#0D6EFD]' : 'border-border hover:border-grey'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover rounded-sm" />
                </button>
              ))}
            </div>
          </div>

          {/* Center: Product Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {p.stock > 0 ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#00B517"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  <span className="text-sm text-green font-medium">In stock ({p.stock})</span>
                </>
              ) : (
                <span className="text-sm text-red font-medium">Out of stock</span>
              )}
            </div>

            <h1 className="text-xl font-semibold text-dark mb-2" id="product-title">{p.name}</h1>

            <div className="flex flex-wrap items-center gap-3 text-sm mb-4">
              <div className="flex items-center gap-1">
                <div className="flex gap-[1px]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill={j < Math.round(p.rating / 2) ? '#FF9017' : '#DEE2E7'}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <span className="text-[#FF9017] font-medium ml-1">{p.rating}</span>
              </div>
              <span className="text-grey">•</span>
              <span className="text-grey flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                32 reviews
              </span>
              <span className="text-grey">•</span>
              <span className="text-grey flex items-center gap-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                {p.orders || 154} sold
              </span>
            </div>

            {/* Pricing */}
            <div className="bg-[#FFF0DF] rounded-lg overflow-hidden mb-4">
              <div className="grid grid-cols-3 divide-x divide-[#E0D4C0]">
                {[
                  { range: '50-100 pcs', price: p.price },
                  { range: '100-700 pcs', price: +(p.price * 0.92).toFixed(2) },
                  { range: '700+ pcs', price: +(p.price * 0.80).toFixed(2) }
                ].map((tier, i) => (
                  <div key={i} className={`p-3 text-center ${i === 0 ? 'bg-[#FFE4C9]' : ''}`}>
                    <div className={`text-lg font-bold ${i === 0 ? 'text-[#FA3434]' : 'text-dark'}`}>
                      ${tier.price.toFixed(2)}
                    </div>
                    <div className="text-xs text-grey">{tier.range}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Specs */}
            <div className="space-y-3 text-sm">
              <div className="flex gap-4">
                <span className="text-grey w-[100px] shrink-0">Category:</span>
                <span className="text-dark capitalize">{p.category}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-grey w-[100px] shrink-0">Brand:</span>
                <span className="text-dark">{p.brand}</span>
              </div>
              <div className="flex gap-4">
                <span className="text-grey w-[100px] shrink-0">Stock:</span>
                <span className="text-dark">{p.stock} units</span>
              </div>
              {p.originalPrice && (
                <div className="flex gap-4">
                  <span className="text-grey w-[100px] shrink-0">Was:</span>
                  <span className="text-grey line-through">${p.originalPrice.toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={p.stock <= 0}
              id="add-to-cart-btn"
              className={`mt-4 w-full sm:w-auto px-8 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                addedToCart
                  ? 'bg-[#00B517] text-white'
                  : p.stock > 0
                    ? 'bg-[#FF9017] text-white hover:bg-[#e68015]'
                    : 'bg-grey-light text-grey cursor-not-allowed'
              }`}
            >
              {addedToCart ? '✓ Added to Cart!' : p.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>

          {/* Right: Seller Info */}
          <div className="lg:w-[240px] shrink-0 space-y-4">
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(p.brand)}&background=random&size=48`} alt={p.brand} className="w-12 h-12 rounded-full object-cover bg-grey-light" />
                <div>
                  <p className="text-sm font-medium text-dark">{p.brand} Store</p>
                </div>
              </div>
              <hr className="border-border mb-3" />
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 text-center">🏳️</span>
                  <span className="text-grey">Germany, Berlin</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 text-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0D6EFD"><path d="M12 1l3.22 3.22h4.56v4.56L23 12l-3.22 3.22v4.56h-4.56L12 23l-3.22-3.22H4.22v-4.56L1 12l3.22-3.22V4.22h4.56L12 1zm-1.09 14.5l6.18-6.18-1.41-1.41-4.77 4.77-2.12-2.12-1.41 1.41 3.53 3.53z"/></svg>
                  </span>
                  <span className="text-grey">Verified Seller</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 text-center">🌐</span>
                  <span className="text-grey">Worldwide shipping</span>
                </div>
              </div>
              <button className="w-full bg-[#0D6EFD] text-white py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors mb-2" id="send-inquiry-btn">
                Send inquiry
              </button>
              <button className="w-full border border-[#0D6EFD] text-[#0D6EFD] py-2.5 rounded-lg text-sm font-medium hover:bg-[#E5F1FF] transition-colors">
                Seller's profile
              </button>
            </div>

            <div className="flex justify-center mt-2">
              <button className="flex items-center gap-2 text-sm text-[#0D6EFD] font-medium hover:underline transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                Save for later
              </button>
            </div>
          </div>
        </div>

        {/* Mobile: Send inquiry */}
        <div className="lg:hidden mt-4 flex gap-2">
          <button className="flex-1 bg-[#0D6EFD] text-white py-3 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
            Send inquiry
          </button>
          <button className="w-12 h-12 border border-border rounded-lg flex items-center justify-center text-[#0D6EFD]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ===== DESCRIPTION TABS ===== */}
      <div className="bg-white rounded-lg border border-border mb-5">
        <div className="flex border-b border-border overflow-x-auto">
          {tabs.map((tab) => {
            const key = tab.toLowerCase().replace(' ', '-')
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                  activeTab === key ? 'text-[#0D6EFD] border-b-2 border-[#0D6EFD]' : 'text-grey hover:text-dark'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        <div className="p-5">
          {activeTab === 'description' && (
            <div>
              <p className="text-sm text-grey leading-relaxed mb-6">{p.description}</p>
              <table className="w-full max-w-[500px] text-sm mb-6">
                <tbody>
                  {[
                    ['Category', p.category],
                    ['Brand', p.brand],
                    ['Stock', `${p.stock} units`],
                    ['Rating', `${p.rating}/10`],
                    ['Orders', `${p.orders} total`]
                  ].map(([key, val]) => (
                    <tr key={key} className="border border-border">
                      <td className="py-2 px-4 bg-[#EFF2F4] font-medium text-dark capitalize w-[140px]">{key}</td>
                      <td className="py-2 px-4 text-grey capitalize">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className="space-y-2">
                {["High quality product with premium finish", "Available in multiple variants", "Fast worldwide shipping available", "Verified seller with great ratings"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-grey">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0D6EFD"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'reviews' && (
            <p className="text-sm text-grey">No reviews yet. Be the first to leave a review!</p>
          )}

          {activeTab === 'shipping' && (
            <p className="text-sm text-grey">{p.freeShipping ? 'Free worldwide shipping included!' : 'Standard shipping rates apply.'} Delivery takes 7-14 business days.</p>
          )}

          {activeTab === 'about-seller' && (
            <p className="text-sm text-grey">{p.brand} Store is a verified seller. Specializing in quality {p.category} products with worldwide shipping.</p>
          )}
        </div>
      </div>

      {/* ===== RELATED PRODUCTS ===== */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-dark mb-4">Related products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {relatedProducts.map((rp) => (
              <Link key={rp.id} to={`/product/${rp.id}`} className="bg-white rounded-lg border border-border p-4 hover:shadow-lg transition-shadow group">
                <div className="aspect-square mb-3 overflow-hidden rounded-md">
                  <img src={rp.image} alt={rp.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <p className="text-base font-bold text-dark">${rp.price.toFixed(2)}</p>
                <p className="text-sm text-grey mt-1 line-clamp-2">{rp.name}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
