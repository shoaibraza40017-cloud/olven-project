import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const SideBar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r-2 '>
      <div className=' flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
         <NavLink to='/add' className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg">
           <img src={assets.add_icon} className=' w-5 h-5'/>
           <p className=' hidden md:block'>Add Products</p>
        </NavLink>
         <NavLink to='/list' className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg">
           <img src={assets.order_icon} className=' w-5 h-5'/>
           <p className=' hidden md:block'>List Products</p>
        </NavLink>
         <NavLink to='/orders' className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg">
           <img src={assets.order_icon} className=' w-5 h-5'/>
           <p className=' hidden md:block'>Orders</p>
        </NavLink>
        <NavLink to='/coupons' className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-lg">
           <img src={assets.order_icon} className=' w-5 h-5'/>
           <p className=' hidden md:block'>Coupons</p>
        </NavLink>
 
      </div>

    </div>
  )
}

export default SideBar