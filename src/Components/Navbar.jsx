import React from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
  return (
    <div className=' justify-center flex items-center '>
       <nav className=' w-[86%] h-15  flex  justify-between items-center rounded-xl bg-gray-500/30'>
        <h1 className=' text-2xl font-semibold '>Shop Loy</h1>
        <ul className=' flex justify-content-between items-center gap-10 '>
            <li className=" hover:scale-110 transition-all hover:text-blue-800 cursor-pointer"><NavLink to="/">Home</NavLink></li>
            <li className=" hover:scale-110 transition-all hover:text-blue-800 cursor-pointer"><NavLink to="/about">About</NavLink></li>
            <li className=" hover:scale-110 transition-all hover:text-blue-800 cursor-pointer"><NavLink to="/contact">Contact</NavLink></li>
            <li className=" hover:scale-110 transition-all hover:text-blue-800 cursor-pointer"><NavLink to="service">Service</NavLink></li>
        </ul>
        <div>
            <input  type="text" name="" id="" placeholder='Search' className=' border-b-white border-b-2 outline-0 mr-4 w-36    h-7' />
        </div>
       </nav>
    </div>
  )
}

export default Navbar
