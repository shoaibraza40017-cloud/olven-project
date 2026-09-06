import React, { useState } from "react"
import { NavLink } from "react-router-dom"
import { assets } from "../assets/assets"
import { Menu } from "lucide-react"

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(true)

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
     ${isActive ? "bg-black text-white" : "text-gray-700 hover:bg-gray-100"}`

  return (
    <aside
      className={`h-full bg-white border-r transition-all duration-300
      ${isOpen ? "w-64" : "w-20"}`}
    >
      {/* Toggle */}
      <div className="flex justify-around p-3 border-b">
        <p>Admin Panel</p>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded hover:bg-gray-100"
        >
          <Menu size={18} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">

        <NavLink to="/" className={linkClass}>
          <img src={assets.add_icon} className="w-5 h-5" />
          {isOpen && "Dashboard"}
        </NavLink>

        <NavLink to="/add" className={linkClass}>
          <img src={assets.add_icon} className="w-5 h-5" />
          {isOpen && "Add Products"}
        </NavLink>

        <NavLink to="/list" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "List Products"}
        </NavLink>

        <NavLink to="/orders" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Orders"}
        </NavLink>

        <NavLink to="/custom-orders" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Custom Orders"}
        </NavLink>

        <NavLink to="/coupons" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Coupons"}
        </NavLink>

        {/* <NavLink to="/avish-add" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Avish Add"}
        </NavLink> */}

        {/* <NavLink to="/avish-list" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Avish List"}
        </NavLink> */}

        {/* <NavLink to="/avish-orders" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Avish Orders"}
        </NavLink> */}

        {/* <NavLink to="/avish-coupons" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Avish Coupons"}
        </NavLink> */}

        <NavLink to="/users" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Users"}
        </NavLink>

        <NavLink to="/admin/hero/arif" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Arif Banner"}
        </NavLink>

        <NavLink to="/admin/hero" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Avish Banner"}
        </NavLink>

         <NavLink to="/review" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Upload Review"}
        </NavLink>

        <NavLink to="/latest-callection" className={linkClass}>
          <img src={assets.order_icon} className="w-5 h-5" />
          {isOpen && "Upload Latest Collection"}
        </NavLink>

      </nav>
    </aside>
  )
}

export default SideBar