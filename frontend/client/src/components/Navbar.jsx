import React from 'react'

export const Navbar = () => {
  return (
    <div>
         <nav className="flex justify-between items-center px-6 py-4">

        <ul className="flex flex-row right-0 justify-between items-center gap-6">
          <li className="hover:text-yellow-400 cursor-pointer transition">Home</li>
          <li className="hover:text-yellow-400 cursor-pointer transition">About</li>
          <li className="hover:text-yellow-400 cursor-pointer transition">Contact</li>
        </ul>
      </nav>
    </div>
  )
}
