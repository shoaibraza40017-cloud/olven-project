import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import {
  FaFacebook,
  FaHeart,
  FaInstagram,
  FaPhone,
  FaTwitter,
  FaUser,
  FaWhatsapp,
  FaBars,
  FaTimes,
  FaHome,
} from 'react-icons/fa'

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const location = useLocation()

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
    wishlistItems,
  } = useContext(ShopContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    navigate('/login')
  }

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Collection', to: '/collection' },
    { name: 'Accessories', to: '/accessories' },
    { name: 'About Us', to: '/about' },
    { name: 'Contact', to: '/contact' },
    {name: 'A Vish', to: '/avish'}
  ]

  return (
    <>
      {/* NAVBAR CONTAINER */}
      <div className="
  w-full h-16 flex items-center justify-between
  px-4 md:px-16 lg:px-20 xl:px-28
  bg-white border-b shadow-md
  fixed top-0 left-0 z-50
">

        {/* LOGO */}
        <Link to='/' className=' hidden sm:inline'>
          <img
            className='h-10 md:h-12 w-auto object-contain '
            // src={assets.logo_image}
            src={assets.navbar_logo}
            alt='Logo'
          />
        </Link>

        {/* DESKTOP NAV LINKS */}
        <ul className='hidden lg:flex gap-6 xl:gap-10 xl:text-sm md:text-xs text-gray-800'>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `uppercase hover:text-black transition-colors ${
                  isActive ? 'font-semibold border-b-2 border-black' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </ul>

        {/* ACTION BUTTONS FOR DESKTOP*/}
        <div className='sm:flex hidden items-center gap-3 md:gap-3 xl:gap-5'>
          {/* Search Icon - Show only on product pages */}
        <Link to='/collection'>
          {(location.pathname.includes('/collection') ||
            location.pathname.includes('/mens') ||
            location.pathname.includes('/') ||
            location.pathname.includes('/womens') ||
            location.pathname.includes('/accessories')) && (
            <button
              onClick={() => setShowSearch(true)}
              className='p-2 hover:bg-gray-200 rounded-full'
            >
              <img src={assets.search_icon} className='w-5' alt='Search' />
            </button>
          )}
          </Link>

          {/* Wishlist */}
          <Link to='/wishlist' className='relative'>
            <FaHeart className='text-red-500 text-xl md:text-2xl' />
            {wishlistItems.length > 0 && (
              <span className='absolute -top-1 -right-3 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center'>
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to='/cart' className='relative flex items-center gap-1  px-2 py-2 '>
            <span className='text-sm text-gray-800 hidden md:inline'>CART</span>
            <img src={assets.cart_icon} className='w-5' alt='Cart' />
            {getCartCount() > 0 && (
              <span className='absolute -top-1 -right-2 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center'>
                {getCartCount()}
              </span>
            )}
          </Link>

          {/* Profile Dropdown */}
          <div className='relative group'>
            <div
              className=' text-black p-2 flex items-center gap-1 cursor-pointer'
              onClick={() => token || navigate('/login')}
            >
              {!token && <span className='hidden md:inline text-black text-sm'>LOGIN</span>}
              <FaUser className=' text-black md:text-black' size={20} />
            </div>

            {token && (
              <div className='absolute -right-10 -top-20 bg-white border rounded shadow-lg hidden group-hover:flex flex-col min-w-[150px] py-2 z-20'>
                {/* <button
                  className='text-left px-4 py-2 hover:bg-gray-100 text-sm'
                  onClick={() => navigate('/my-profile')}
                >
                  My Profile
                </button> */}
                <button
                  className='text-left px-4 py-2 hover:bg-gray-100 text-sm'
                  onClick={() => navigate('/orders')}
                >
                  My Orders
                </button>
                <button
                  className='text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500'
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setVisible(true)} className='lg:hidden'>
            <FaBars className='text-xl' />
          </button>
        </div>


        {/* ACTION BUTTONS FOR MOBILE*/}
        <div className='flex items-center justify-between w-full gap-3 md:gap-3 xl:gap-5 sm:hidden'>

              {/* Home */}
          <Link to='/' className='relative'>
            <FaHome className=' text-2xl'/>
          </Link>
          

          {/* Search Icon - Show only on product pages */}
          <Link to='/collection'>
            {(location.pathname.includes('/collection') ||
            location.pathname.includes('/mens') ||
            location.pathname.includes('/womens') ||
            location.pathname.includes('/') ||
            location.pathname.includes('/accessories')) && (
            <button
              onClick={() => setShowSearch(true)}
              className='p-2 hover:bg-gray-200 rounded-full'
            >
              <img src={assets.search_icon} className='w-5' alt='Search' />
            </button>
          )}
          </Link>

          {/* Wishlist */}
          <Link to='/wishlist' className='relative'>
            <FaHeart className='text-red-500 text-xl md:text-2xl' />
            {wishlistItems.length > 0 && (
              <span className='absolute -top-1 -right-3 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center'>
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to='/cart' className='relative flex items-center gap-1  px-2 py-2 '>
            <span className='text-sm text-gray-800 hidden md:inline'>CART</span>
            <img src={assets.cart_icon} className='w-5' alt='Cart' />
            {getCartCount() > 0 && (
              <span className='absolute -top-1 -right-2 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center'>
                {getCartCount()}
              </span>
            )}
          </Link>

          {/* Profile Dropdown */}
          <div className='relative group'>
            <div
              className=' text-black p-2 flex items-center gap-1 cursor-pointer'
              onClick={() => token || navigate('/login')}
            >
              {!token && <span className='hidden md:inline text-black text-sm'>LOGIN</span>}
              <FaUser className=' text-black md:text-black' size={20} />
            </div>

            {token && (
              <div className='absolute right-0 bottom-7 bg-white border rounded shadow-lg hidden group-hover:flex flex-col min-w-[150px] py-2 z-20'>
                {/* <button
                  className='text-left px-4 py-2 hover:bg-gray-100 text-sm'
                  onClick={() => navigate('/my-profile')}
                >
                  My Profile
                </button> */}
                <button
                  className='text-left px-4 py-2 hover:bg-gray-100 text-sm'
                  onClick={() => navigate('/orders')}
                >
                  My Orders
                </button>
                <button
                  className='text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500'
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setVisible(true)} className='lg:hidden'>
            <FaBars className='text-xl' />
          </button>
        </div>


      </div>


      {/* MOBILE DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] max-w-xs bg-white z-40 transform ${
          visible ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 shadow-lg`}
      >
        <div className='flex justify-between items-center p-4 border-b'>
          <p className='text-lg font-medium'>Menu</p>
          <button onClick={() => setVisible(false)}>
            <FaTimes className='text-xl' />
          </button>
        </div>

        <nav className='flex flex-col p-4 text-gray-700 font-medium'>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className='py-3 px-2 border-b'
              onClick={() => setVisible(false)}
            >
              {link.name}
            </NavLink>
          ))}
          {!token ? (
            <button
              onClick={() => {
                navigate('/login')
                setVisible(false)
              }}
              className='text-left py-3'
            >
              Log In
            </button>
          ) : (
            <>
              {/* <button
                onClick={() => {
                  navigate('/my-profile')
                  setVisible(false)
                }}
                className='text-left py-3'
              >
                My Profile
              </button> */}
              <button
                onClick={() => {
                  navigate('/orders')
                  setVisible(false)
                }}
                className='text-left py-3'
              >
                My Orders
              </button>
              <button
                onClick={() => {
                  logout()
                  setVisible(false)
                }}
                className='text-left py-3 text-red-500'
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>

      {/* BACKDROP when mobile menu open */}
      {visible && (
        <div
          onClick={() => setVisible(false)}
          className='fixed inset-0 bg-black bg-opacity-40 z-30'
        />
      )}

    </>
  )
}

export default Navbar