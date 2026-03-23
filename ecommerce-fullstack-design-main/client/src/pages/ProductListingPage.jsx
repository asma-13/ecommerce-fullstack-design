import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchProducts } from '../api'

const filterBrands = ['Samsung', 'Apple', 'Huawei', 'Poco', 'Canon', 'Sony']
const filterFeatures = ['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory']
const filterCategories = ['Mobile accessory', 'Electronics', 'Smartphones', 'Modern tech']

export default function ProductListingPage() {
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''
  const categoryQuery = searchParams.get('category') || ''

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('list')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [selectedCondition, setSelectedCondition] = useState('Any')

  useEffect(() => {
    setLoading(true)
    fetchProducts(searchQuery, categoryQuery)
      .then(data => setProducts(data))
      .catch(err => console.error('Failed to fetch products:', err))
      .finally(() => setLoading(false))
  }, [searchQuery, categoryQuery])

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    )
  }

  // Client-side brand filter on top of server search
  const filteredProducts = selectedBrands.length > 0
    ? products.filter(p => selectedBrands.includes(p.brand))
    : products

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      {/* Breadcrumbs */}
      <nav className="text-sm text-grey mb-4 flex items-center gap-2" id="breadcrumbs">
        <Link to="/" className="hover:text-[#0D6EFD]">Home</Link>
        <span>›</span>
        {searchQuery ? (
          <span className="text-dark">Search: "{searchQuery}"</span>
        ) : categoryQuery ? (
          <span className="text-dark capitalize">Category: {categoryQuery}</span>
        ) : (
          <span className="text-dark">All Products</span>
        )}
      </nav>

      <div className="flex flex-col md:flex-row gap-5">
        {/* ===== FILTER SIDEBAR ===== */}
        <aside className="hidden md:block w-[240px] shrink-0 space-y-5" id="filter-sidebar">
          <div>
            <h3 className="font-semibold text-dark mb-3">Category</h3>
            <ul className="space-y-2">
              {filterCategories.map((cat) => (
                <li key={cat}>
                  <Link 
                    to={`/products?category=${encodeURIComponent(cat.toLowerCase())}`}
                    className={`text-sm hover:text-[#0D6EFD] transition-colors ${categoryQuery.toLowerCase() === cat.toLowerCase() ? 'text-[#0D6EFD] font-medium' : 'text-grey'}`}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
              <li><Link to="/products" className={`text-sm font-medium hover:underline ${!categoryQuery ? 'text-[#0D6EFD]' : 'text-grey'}`}>See all</Link></li>
            </ul>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-semibold text-dark mb-3 flex items-center justify-between">
              Brands
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
            </h3>
            <ul className="space-y-2">
              {filterBrands.map((brand) => (
                <li key={brand}>
                  <label className="flex items-center gap-2 text-sm text-dark cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-border accent-[#0D6EFD]"
                    />
                    {brand}
                  </label>
                </li>
              ))}
              <li><button className="text-sm text-[#0D6EFD] font-medium">See all</button></li>
            </ul>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-semibold text-dark mb-3 flex items-center justify-between">
              Features
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
            </h3>
            <ul className="space-y-2">
              {filterFeatures.map((feat) => (
                <li key={feat}>
                  <label className="flex items-center gap-2 text-sm text-dark cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-border accent-[#0D6EFD]" />
                    {feat}
                  </label>
                </li>
              ))}
              <li><button className="text-sm text-[#0D6EFD] font-medium">See all</button></li>
            </ul>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-semibold text-dark mb-3 flex items-center justify-between">
              Price range
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
            </h3>
            <input type="range" className="w-full accent-[#0D6EFD] mb-3" />
            <div className="flex gap-2 mb-3">
              <input type="number" placeholder="0" className="w-full border border-border rounded-md px-3 py-2 text-sm outline-none" />
              <input type="number" placeholder="999999" className="w-full border border-border rounded-md px-3 py-2 text-sm outline-none" />
            </div>
            <button className="w-full border border-[#0D6EFD] text-[#0D6EFD] py-2 rounded-md text-sm font-medium hover:bg-[#0D6EFD] hover:text-white transition-colors">
              Apply
            </button>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-semibold text-dark mb-3 flex items-center justify-between">
              Condition
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
            </h3>
            <ul className="space-y-2">
              {['Any', 'Refurbished', 'Brand new'].map((cond) => (
                <li key={cond}>
                  <label className="flex items-center gap-2 text-sm text-dark cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      checked={selectedCondition === cond}
                      onChange={() => setSelectedCondition(cond)}
                      className="w-4 h-4 accent-[#0D6EFD]"
                    />
                    {cond}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <hr className="border-border" />

          <div>
            <h3 className="font-semibold text-dark mb-3 flex items-center justify-between">
              Ratings
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
            </h3>
            <ul className="space-y-2">
              {[5, 4, 3, 2].map((stars) => (
                <li key={stars}>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 accent-[#0D6EFD]" />
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill={j < stars ? '#FF9017' : '#DEE2E7'}>
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      ))}
                    </div>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ===== MAIN CONTENT ===== */}
        <div className="flex-1">
          {/* Results Header */}
          <div className="bg-white rounded-lg border border-border p-4 mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-sm">
              {loading ? 'Loading...' : `${filteredProducts.length} items`}
              {searchQuery && <> for <strong>"{searchQuery}"</strong></>}
              {categoryQuery && !searchQuery && <> in <strong>{categoryQuery}</strong></>}
            </p>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-grey cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[#0D6EFD]" />
                Verified only
              </label>

              <div className="flex sm:hidden gap-2">
                <button className="border border-border px-3 py-1.5 rounded-md text-sm text-grey">Sort: Newest</button>
                <button className="border border-border px-3 py-1.5 rounded-md text-sm text-grey">Filter (3)</button>
              </div>

              <div className="hidden sm:flex items-center gap-2">
                <select className="border border-border rounded-md px-3 py-2 text-sm outline-none">
                  <option>Featured</option>
                  <option>Lowest price</option>
                  <option>Highest price</option>
                </select>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md border ${viewMode === 'grid' ? 'border-[#0D6EFD] bg-[#E5F1FF]' : 'border-border'} transition-colors`}
                  id="grid-view-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={viewMode === 'grid' ? '#0D6EFD' : '#8B96A5'}>
                    <path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"/>
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md border ${viewMode === 'list' ? 'border-[#0D6EFD] bg-[#E5F1FF]' : 'border-border'} transition-colors`}
                  id="list-view-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={viewMode === 'list' ? '#0D6EFD' : '#8B96A5'}>
                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Tags */}
          {selectedBrands.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedBrands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => toggleBrand(brand)}
                  className="flex items-center gap-1.5 px-3 py-1.5 border border-[#0D6EFD] rounded-md text-sm text-[#0D6EFD] hover:bg-[#0D6EFD] hover:text-white transition-colors"
                >
                  {brand}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                </button>
              ))}
            </div>
          )}

          {/* Loading Spinner */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-[#0D6EFD] border-t-transparent rounded-full animate-spin"></div>
              <span className="ml-3 text-grey text-sm">Loading products...</span>
            </div>
          )}

          {/* No Results */}
          {!loading && filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-grey text-lg">No products found{searchQuery ? ` for "${searchQuery}"` : ''}</p>
              <Link to="/products" className="text-[#0D6EFD] text-sm mt-2 inline-block">Clear search</Link>
            </div>
          )}

          {/* ===== LIST VIEW ===== */}
          {!loading && viewMode === 'list' && filteredProducts.length > 0 && (
            <div className="space-y-3">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg border border-border p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow relative">
                  <Link to={`/product/${product.id}`} className="w-full sm:w-[210px] h-[210px] shrink-0 bg-white rounded-md overflow-hidden flex items-center justify-center border border-border">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain p-2" />
                  </Link>
                  <div className="flex-1 pr-12">
                    <Link to={`/product/${product.id}`} className="text-[16px] font-semibold text-dark hover:text-[#0D6EFD] transition-colors leading-tight">
                      {product.name}
                    </Link>
                    <div className="mt-2.5 flex items-baseline gap-2">
                      <span className="text-[20px] font-bold text-dark">${product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-[15px] font-medium text-[#8B96A5] line-through">${product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-[13px]">
                      <div className="flex gap-[1px]">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill={j < Math.round(product.rating / 2) ? '#FF9017' : '#DEE2E7'}>
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        ))}
                      </div>
                      <span className="text-[#FF9017] font-medium">{product.rating}</span>
                      <span className="text-[#8B96A5]">•</span>
                      <span className="text-[#8B96A5]">{product.orders} orders</span>
                      {product.freeShipping && (
                        <>
                          <span className="text-[#8B96A5]">•</span>
                          <span className="text-[#00B517] font-medium">Free Shipping</span>
                        </>
                      )}
                    </div>
                    <p className="mt-3 text-[15px] text-[#505050] line-clamp-2 leading-relaxed max-w-[500px]">{product.description}</p>
                    <Link to={`/product/${product.id}`} className="inline-block mt-3 text-[15px] text-[#0D6EFD] font-medium hover:underline">
                      View details
                    </Link>
                  </div>
                  {/* Heart Icon Button */}
                  <button className="absolute top-4 right-4 w-10 h-10 rounded text-[#0D6EFD] border border-border bg-white flex items-center justify-center hover:bg-[#E5F1FF] transition-colors shadow-sm">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* ===== GRID VIEW ===== */}
          {!loading && viewMode === 'grid' && filteredProducts.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow group"
                >
                  <div className="aspect-square p-4 flex items-center justify-center bg-white">
                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-3 border-t border-border">
                    <p className="text-base font-bold text-dark">${product.price.toFixed(2)}</p>
                    <p className="text-sm text-grey mt-1 line-clamp-2">{product.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && filteredProducts.length > 0 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              {[1, 2, 3, '...', 10].map((page, i) => (
                <button
                  key={i}
                  className={`w-9 h-9 rounded-md text-sm font-medium transition-colors ${
                    page === 1 ? 'bg-[#0D6EFD] text-white' : 'border border-border text-grey hover:border-[#0D6EFD] hover:text-[#0D6EFD]'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
