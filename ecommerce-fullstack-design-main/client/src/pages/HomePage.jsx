import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../api'
import { categories, dealItems, homeOutdoorItems, electronicsItems } from '../data/products'
import { useAuth } from '../context/AuthContext'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchProducts()
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products:', err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5 space-y-5">
      {/* ======== HERO SECTION ======== */}
      <section className="bg-white rounded-lg border border-border overflow-hidden" id="hero-section">
        <div className="flex flex-col md:flex-row">
          {/* Category Sidebar — Desktop only */}
          <aside className="hidden md:block w-[240px] border-r border-border py-3 shrink-0">
            {categories.map((cat, i) => (
              <Link
                key={cat}
                to={cat === 'All category' ? '/products' : `/products?category=${encodeURIComponent(cat.toLowerCase())}`}
                className={`block px-5 py-2 text-sm hover:bg-[#E5F1FF] hover:text-[#0D6EFD] transition-colors ${i === 0 ? 'bg-[#E5F1FF] text-[#0D6EFD] font-medium' : 'text-dark'}`}
              >
                {cat}
              </Link>
            ))}
          </aside>

          {/* Hero Banner */}
          <div className="flex-1 relative bg-gradient-to-r from-[#E3F0E3] to-[#a8e6cf] p-6 md:p-10 flex items-center min-h-[300px] md:min-h-[360px]">
            <div className="z-10">
              <p className="text-dark/80 text-sm md:text-base mb-1">Latest trending</p>
              <h1 className="text-2xl md:text-3xl font-bold text-dark mb-4">Electronic items</h1>
              <Link
                to="/products"
                className="inline-block bg-white text-dark px-6 py-2.5 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
              >
                Learn more
              </Link>
            </div>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
              alt="Electronics"
              className="absolute right-4 bottom-4 w-[180px] md:w-[260px] h-auto object-contain opacity-80"
            />
          </div>

          {/* Right Sidebar — Desktop only */}
          <div className="hidden lg:flex flex-col gap-3 p-4 w-[200px] shrink-0">
            <div className="bg-[#E3F0FF] rounded-lg p-4 text-center">
              <div className="w-11 h-11 bg-[#127FFF] rounded-full mx-auto flex items-center justify-center mb-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              </div>
              <p className="text-sm text-dark font-medium">Hi, {user ? user.name : 'User'}<br/>let's get started</p>
              {!user ? (
                <>
                  <Link to="/register" className="mt-2 block bg-[#0D6EFD] text-white text-xs py-2 rounded-lg hover:bg-primary-dark transition-colors text-center">Join now</Link>
                  <Link to="/login" className="mt-1.5 block w-full text-[#0D6EFD] text-xs py-2 rounded-lg border border-border bg-white hover:bg-[#E5F1FF] transition-colors text-center">Log in</Link>
                </>
              ) : (
                <Link to="/profile" className="mt-2 block bg-[#0D6EFD] text-white text-xs py-2 rounded-lg hover:bg-primary-dark transition-colors text-center">My Profile</Link>
              )}
            </div>
            <div className="bg-[#F38332] rounded-lg p-4 text-white text-sm font-medium">
              Get US $10 off<br/>with a new<br/>supplier
            </div>
            <div className="bg-[#55BDC3] rounded-lg p-4 text-white text-sm font-medium">
              Send quotes with<br/>supplier<br/>preferences
            </div>
          </div>
        </div>

        {/* Mobile Category Tags */}
        <div className="md:hidden flex gap-2 px-4 py-3 overflow-x-auto">
          {['All category', 'Gadgets', 'Clothes', 'Accessories'].map((tag) => (
            <Link
              key={tag}
              to={tag === 'All category' ? '/products' : `/products?category=${encodeURIComponent(tag.toLowerCase())}`}
              className="shrink-0 px-4 py-1.5 rounded-lg border border-[#0D6EFD] text-[#0D6EFD] text-sm hover:bg-[#0D6EFD] hover:text-white transition-colors"
            >
              {tag}
            </Link>
          ))}
        </div>
      </section>

      {/* ======== DEALS AND OFFERS ======== */}
      <section className="bg-white rounded-lg border border-border overflow-hidden" id="deals-section">
        <div className="flex flex-col md:flex-row">
          <div className="p-5 md:p-6 md:w-[280px] md:border-r border-border shrink-0">
            <h2 className="text-xl font-bold text-dark">Deals and offers</h2>
            <p className="text-grey text-sm mt-1">Hygiene equipments</p>
            <div className="flex gap-2 mt-4">
              {[
                { val: '04', label: 'Days' },
                { val: '13', label: 'Hour' },
                { val: '34', label: 'Min' },
                { val: '56', label: 'Sec' }
              ].map((t) => (
                <div key={t.label} className="bg-[#606060] text-white text-center rounded-md px-2 py-2 min-w-[45px]">
                  <div className="text-lg font-bold">{t.val}</div>
                  <div className="text-[10px]">{t.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 flex overflow-x-auto">
            {dealItems.map((item, i) => (
              <div key={i} className="flex-1 min-w-[150px] border-l border-border p-4 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <img src={item.image} alt={item.name} className="w-[120px] h-[120px] object-contain mb-3" />
                <p className="text-sm text-dark">{item.name}</p>
                <span className="mt-1 inline-block bg-[#FFE3E3] text-[#EB001B] text-xs font-medium px-2.5 py-1 rounded-full">
                  {item.discount}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== HOME AND OUTDOOR ======== */}
      <CategoryGrid title="Home and outdoor" bgColor="from-[#E4C590] to-[#D4A76A]" items={homeOutdoorItems} />

      {/* ======== CONSUMER ELECTRONICS ======== */}
      <CategoryGrid title="Consumer electronics" bgColor="from-[#C1D5F4] to-[#90B5E2]" items={electronicsItems} />

      {/* ======== SUPPLIER INQUIRY ======== */}
      <section className="relative rounded-lg overflow-hidden" id="inquiry-section">
        <div className="bg-gradient-to-r from-[#2C7CF1] to-[#0D6EFD] p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              An easy way to send<br />requests to all suppliers
            </h2>
            <p className="text-white/80 text-sm max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
            </p>
          </div>
          <div className="bg-white rounded-lg p-5 w-full md:w-[340px] shadow-lg shrink-0">
            <h3 className="font-semibold text-dark mb-4">Send quote to suppliers</h3>
            <input className="w-full border border-border rounded-lg px-4 py-2.5 text-sm mb-3 outline-none focus:border-[#0D6EFD] transition-colors" placeholder="What item you need?" />
            <textarea className="w-full border border-border rounded-lg px-4 py-2.5 text-sm mb-3 outline-none focus:border-[#0D6EFD] transition-colors resize-none h-20" placeholder="Type more details" />
            <input className="w-full border border-border rounded-lg px-4 py-2.5 text-sm mb-4 outline-none focus:border-[#0D6EFD] transition-colors" placeholder="Quantity" />
            <button className="w-full bg-[#0D6EFD] text-white py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
              Send inquiry
            </button>
          </div>
        </div>
      </section>

      {/* ======== RECOMMENDED ITEMS (from API) ======== */}
      <section id="recommended-section">
        <h2 className="text-xl font-bold text-dark mb-4">Recommended items</h2>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-[#0D6EFD] border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3 text-grey text-sm">Loading products...</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.slice(0, 10).map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="bg-white rounded-lg border border-border p-4 hover:shadow-lg transition-shadow group"
              >
                <div className="aspect-square mb-3 overflow-hidden rounded-md">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-base font-bold text-dark">${product.price.toFixed(2)}</p>
                <p className="text-sm text-grey mt-1 line-clamp-2">{product.name}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* ======== OUR EXTRA SERVICES ======== */}
      <section id="services-section">
        <h2 className="text-xl font-bold text-dark mb-4">Our extra services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { title: 'Source from Industry Hubs', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=300' },
            { title: 'Customize Your Products', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300' },
            { title: 'Fast, reliable shipping by ocean or air', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=300' },
            { title: 'Product monitoring and inspection', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300' }
          ].map((service, i) => (
            <div key={i} className="rounded-lg overflow-hidden bg-white border border-border group hover:shadow-lg transition-shadow">
              <div className="h-[140px] overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-dark">{service.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======== NEWSLETTER ======== */}
      <section className="bg-[#EFF2F4] rounded-lg p-8 text-center" id="newsletter-section">
        <h2 className="text-xl font-bold text-dark mb-2">Subscribe on our newsletter</h2>
        <p className="text-grey text-sm mb-5">Get daily news on upcoming offers from many suppliers all over the world</p>
        <div className="flex max-w-[400px] mx-auto">
          <div className="flex-1 flex items-center gap-2 bg-white rounded-l-lg border border-border px-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8B96A5" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            <input type="email" placeholder="Email" className="flex-1 py-2.5 text-sm outline-none" />
          </div>
          <button className="bg-[#0D6EFD] text-white px-6 py-2.5 rounded-r-lg text-sm font-medium hover:bg-primary-dark transition-colors">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  )
}

function CategoryGrid({ title, bgColor, items }) {
  return (
    <section className="bg-white rounded-lg border border-border overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <div className={`p-6 md:w-[240px] shrink-0 bg-gradient-to-b ${bgColor} flex flex-col justify-between min-h-[200px] md:min-h-0`}>
          <div>
            <h2 className="text-xl font-bold text-dark">{title}</h2>
            <Link to={`/products?category=${encodeURIComponent(title.split(' ')[1]?.toLowerCase() || 'general')}`} className="inline-block mt-4 bg-white text-dark px-5 py-2 rounded-lg text-sm font-medium hover:shadow-md transition-shadow">
              Source now
            </Link>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3">
          {items.map((item, i) => (
            <Link key={i} to="/products" className="border-l border-b border-border p-4 flex items-center gap-3 hover:bg-[#F7FAFC] transition-colors">
              <div className="flex-1">
                <p className="text-sm text-dark font-medium">{item.name}</p>
                <p className="text-xs text-grey mt-1">From<br/>USD {item.price}</p>
              </div>
              <img src={item.image} alt={item.name} className="w-[80px] h-[80px] object-contain shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
