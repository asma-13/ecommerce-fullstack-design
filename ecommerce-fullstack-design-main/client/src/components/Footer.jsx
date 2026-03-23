import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white pt-10 mt-8">
      {/* Main Footer */}
      <div className="max-w-[1200px] mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 lg:grid-cols-7 gap-8">
          {/* Brand Info */}
          <div className="col-span-1 sm:col-span-2 md:col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#0D6EFD] rounded flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3z"/>
                </svg>
              </div>
              <span className="text-[#8CB7F5] text-[28px] font-bold tracking-tight">Brand</span>
            </Link>
            <p className="text-[#8B96A5] text-[15px] leading-relaxed max-w-[270px]">
              Best information about the company gies here but now lorem ipsum is
            </p>
            <div className="flex gap-2 mt-4">
              {/* social icons circles */}
              {['facebook', 'twitter', 'linkedin', 'instagram', 'youtube'].map((social) => (
                <div key={social} className="w-8 h-8 bg-[#BDC4CD] rounded-full flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-[#0D6EFD] transition-colors">
                  {social[0].toUpperCase()}
                </div>
              ))}
            </div>
          </div>

          {/* About */}
          <div className="col-span-1">
            <h3 className="font-semibold text-dark mb-3 text-[15px]">About</h3>
            <ul className="space-y-2 text-[15px] text-[#8B96A5]">
              <li><Link to="#" className="hover:text-dark">About Us</Link></li>
              <li><Link to="#" className="hover:text-dark">Find store</Link></li>
              <li><Link to="#" className="hover:text-dark">Categories</Link></li>
              <li><Link to="#" className="hover:text-dark">Blogs</Link></li>
            </ul>
          </div>

          {/* Partnership */}
          <div className="col-span-1">
            <h3 className="font-semibold text-dark mb-3 text-[15px]">Partnership</h3>
            <ul className="space-y-2 text-[15px] text-[#8B96A5]">
              <li><Link to="#" className="hover:text-dark">About Us</Link></li>
              <li><Link to="#" className="hover:text-dark">Find store</Link></li>
              <li><Link to="#" className="hover:text-dark">Categories</Link></li>
              <li><Link to="#" className="hover:text-dark">Blogs</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div className="col-span-1">
            <h3 className="font-semibold text-dark mb-3 text-[15px]">Information</h3>
            <ul className="space-y-2 text-[15px] text-[#8B96A5]">
              <li><Link to="#" className="hover:text-dark">Help Center</Link></li>
              <li><Link to="#" className="hover:text-dark">Money Refund</Link></li>
              <li><Link to="#" className="hover:text-dark">Shipping</Link></li>
              <li><Link to="#" className="hover:text-dark">Contact us</Link></li>
            </ul>
          </div>

          {/* For users */}
          <div className="col-span-1">
            <h3 className="font-semibold text-dark mb-3 text-[15px]">For users</h3>
            <ul className="space-y-2 text-[15px] text-[#8B96A5]">
              <li><Link to="/login" className="hover:text-dark">Login</Link></li>
              <li><Link to="/register" className="hover:text-dark">Register</Link></li>
              <li><Link to="#" className="hover:text-dark">Settings</Link></li>
              <li><Link to="/orders" className="hover:text-dark">My Orders</Link></li>
            </ul>
          </div>

          {/* Get app */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-dark mb-3 text-[15px]">Get app</h3>
            <div className="flex flex-col gap-2">
              <div className="bg-dark text-white rounded-md px-3 py-2 flex items-center justify-center cursor-pointer hover:opacity-90">
                 <span className="text-xs">App Store</span>
              </div>
              <div className="bg-dark text-white rounded-md px-3 py-2 flex items-center justify-center cursor-pointer hover:opacity-90">
                 <span className="text-xs">Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#EFF2F4] border-t border-border">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-[15px]">
          <div className="text-[#8B96A5]">© 2023 Ecommerce. </div>
          <div className="flex items-center gap-2 cursor-pointer text-[#8B96A5]">
            <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-5 h-auto" />
            English
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
      </div>
    </footer>
  )
}
