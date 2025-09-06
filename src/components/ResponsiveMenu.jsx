import React from 'react'
import { useUser,UserButton } from '@clerk/clerk-react'
import { FaUserCircle } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const ResponsiveMenu = ({openNav,setOpenNav}) => {
    const {user} = useUser()
  return (
    <div className={`${openNav ? "left-0" : "left-[100%]"} fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md transition-all`}>


        <div>
            <div className='flex items-center justify-start gap-3 '>

                  {
                    user ? <UserButton size={50} /> : <FaUserCircle size={50} />
                  }

                  <div>
                    <h1>{user?.fullName}</h1>
                    <h1 className='text-sm text-slate-500'>Premium User</h1>
                  </div>
            </div>
            <nav className='mt-12'>
                <ul className='flex flex-col gap-7 text-2xl font-semibold'>

                     <Link to={'/'} onClick={()=>setOpenNav(false)} className="cursor-pointer"><li>Home</li></Link> 

                <Link className= "cursor-pointer"  onClick={()=>setOpenNav(false)}    to={'/products'}> <li>Products</li></Link>
             <Link className= "cursor-pointer"     onClick={()=>setOpenNav(false)}    to={'/about'}> <li>About</li></Link>
             <Link className= "cursor-pointer"     onClick={()=>setOpenNav(false)}    to={'/contact'}> <li>Contact</li></Link>

                </ul>

            </nav>
        </div>
 
    </div>
  )
}

export default ResponsiveMenu
