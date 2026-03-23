import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function AdminPage() {
  const { token } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [formData, setFormData] = useState({
    name: '', price: '', originalPrice: '', image: '', description: '',
    category: 'electronics', stock: '', brand: '', rating: '', freeShipping: false
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const fetchAll = () => {
    setLoading(true)
    fetch('/api/products')
      .then(r => r.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchAll() }, [])

  const resetForm = () => {
    setFormData({ name: '', price: '', originalPrice: '', image: '', description: '', category: 'electronics', stock: '', brand: '', rating: '', freeShipping: false })
    setEditProduct(null)
    setShowForm(false)
  }

  const openAdd = () => {
    resetForm()
    setShowForm(true)
  }

  const openEdit = (p) => {
    setEditProduct(p)
    setFormData({
      name: p.name, price: p.price, originalPrice: p.originalPrice || '',
      image: p.image, description: p.description, category: p.category,
      stock: p.stock, brand: p.brand, rating: p.rating, freeShipping: p.freeShipping
    })
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      const url = editProduct ? `/api/products/${editProduct.id}` : '/api/products'
      const method = editProduct ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          originalPrice: formData.originalPrice ? Number(formData.originalPrice) : null,
          stock: Number(formData.stock) || 0,
          rating: Number(formData.rating) || 0
        })
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error) }
      setMessage(editProduct ? 'Product updated!' : 'Product created!')
      resetForm()
      fetchAll()
    } catch (err) {
      setMessage(`Error: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error) }
      setMessage('Product deleted!')
      fetchAll()
    } catch (err) {
      setMessage(`Error: ${err.message}`)
    }
  }

  const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }))

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-dark" id="admin-title">Admin Panel</h1>
          <p className="text-sm text-grey">Manage your product inventory</p>
        </div>
        <button
          onClick={openAdd}
          id="add-product-btn"
          className="bg-[#0D6EFD] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors flex items-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
          Add Product
        </button>
      </div>

      {message && (
        <div className={`rounded-lg px-4 py-3 mb-4 text-sm ${message.startsWith('Error') ? 'bg-red-50 border border-red-200 text-red-600' : 'bg-green-50 border border-green-200 text-green-600'}`}>
          {message}
          <button onClick={() => setMessage('')} className="float-right font-bold">×</button>
        </div>
      )}

      {/* ===== PRODUCT FORM MODAL ===== */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => resetForm()}>
          <div className="bg-white rounded-xl shadow-xl w-full max-w-[600px] max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-dark">{editProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button onClick={resetForm} className="text-grey hover:text-dark text-xl">×</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-dark mb-1">Product Name *</label>
                    <input id="form-name" value={formData.name} onChange={e => updateField('name', e.target.value)} required className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Price *</label>
                    <input id="form-price" type="number" step="0.01" min="0" value={formData.price} onChange={e => updateField('price', e.target.value)} required className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Original Price</label>
                    <input type="number" step="0.01" min="0" value={formData.originalPrice} onChange={e => updateField('originalPrice', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" placeholder="Optional" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Category</label>
                    <select value={formData.category} onChange={e => updateField('category', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors">
                      <option value="electronics">Electronics</option>
                      <option value="clothes">Clothes</option>
                      <option value="bags">Bags</option>
                      <option value="accessories">Accessories</option>
                      <option value="general">General</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Stock</label>
                    <input type="number" min="0" value={formData.stock} onChange={e => updateField('stock', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Brand</label>
                    <input value={formData.brand} onChange={e => updateField('brand', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">Rating (0-10)</label>
                    <input type="number" step="0.1" min="0" max="10" value={formData.rating} onChange={e => updateField('rating', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-dark mb-1">Image URL</label>
                    <input value={formData.image} onChange={e => updateField('image', e.target.value)} className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors" placeholder="https://..." />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-dark mb-1">Description</label>
                    <textarea value={formData.description} onChange={e => updateField('description', e.target.value)} rows="3" className="w-full border border-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-[#0D6EFD] transition-colors resize-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={formData.freeShipping} onChange={e => updateField('freeShipping', e.target.checked)} className="w-4 h-4 accent-[#0D6EFD]" />
                      Free Shipping
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="flex-1 bg-[#0D6EFD] text-white py-2.5 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors disabled:opacity-60">
                    {saving ? 'Saving...' : (editProduct ? 'Update Product' : 'Create Product')}
                  </button>
                  <button type="button" onClick={resetForm} className="px-6 py-2.5 border border-border rounded-lg text-sm text-grey hover:bg-grey-light transition-colors">
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ===== PRODUCTS TABLE ===== */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-[#0D6EFD] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-lg border border-border overflow-hidden">
            <table className="w-full text-sm" id="products-table">
              <thead className="bg-[#F7F8FA]">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-grey">Image</th>
                  <th className="text-left px-4 py-3 font-medium text-grey">Name</th>
                  <th className="text-left px-4 py-3 font-medium text-grey">Price</th>
                  <th className="text-left px-4 py-3 font-medium text-grey">Category</th>
                  <th className="text-left px-4 py-3 font-medium text-grey">Stock</th>
                  <th className="text-right px-4 py-3 font-medium text-grey">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-border hover:bg-[#F7F8FA] transition-colors">
                    <td className="px-4 py-3">
                      <img src={p.image} alt={p.name} className="w-12 h-12 object-contain rounded bg-white" />
                    </td>
                    <td className="px-4 py-3 font-medium text-dark max-w-[250px] truncate">{p.name}</td>
                    <td className="px-4 py-3 text-dark">${p.price.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-[#E5F1FF] text-[#0D6EFD] rounded text-xs font-medium capitalize">{p.category}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-medium ${p.stock > 0 ? 'text-green' : 'text-[#FA3434]'}`}>
                        {p.stock > 0 ? p.stock : 'Out'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => openEdit(p)} className="text-[#0D6EFD] hover:underline text-sm mr-3">Edit</button>
                      <button onClick={() => handleDelete(p.id)} className="text-[#FA3434] hover:underline text-sm">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-lg border border-border p-4">
                <div className="flex gap-3">
                  <img src={p.image} alt={p.name} className="w-16 h-16 object-contain rounded border border-border shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-dark truncate">{p.name}</p>
                    <p className="text-sm font-bold text-dark mt-1">${p.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-[#E5F1FF] text-[#0D6EFD] rounded text-xs capitalize">{p.category}</span>
                      <span className={`text-xs font-medium ${p.stock > 0 ? 'text-green' : 'text-[#FA3434]'}`}>
                        Stock: {p.stock}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => openEdit(p)} className="flex-1 border border-[#0D6EFD] text-[#0D6EFD] py-2 rounded-lg text-xs font-medium hover:bg-[#E5F1FF] transition-colors">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="flex-1 border border-[#FA3434] text-[#FA3434] py-2 rounded-lg text-xs font-medium hover:bg-red-50 transition-colors">Delete</button>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-grey text-center mt-4">{products.length} products total</p>
        </>
      )}
    </div>
  )
}
