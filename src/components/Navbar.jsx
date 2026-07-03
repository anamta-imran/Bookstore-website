import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
   
    <nav className="fixed top-0 left-0 w-full bg-[#F8F5F2]/95 backdrop-blur-md border-b border-[#D4A373] shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img
            src="./logo.jpg"
            alt="BookVerse Logo"
            className="w-12 h-12 rounded-full border-2 border-[#A67C52]"
          />

          <h1 className="text-3xl font-bold text-[#6F4E37]">
            Book<span className="text-[#A67C52]">Verse</span>
          </h1>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 text-[#6F4E37] font-medium">

          <li>
            <Link
              to="/"
              className="hover:text-[#D4A373] transition duration-300"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/books"
              className="hover:text-[#D4A373] transition duration-300"
            >
              Books
            </Link>
          </li>

          <li>
            <Link
              to="/catogries"
              className="hover:text-[#D4A373] transition duration-300"
            >
              Catogries
            </Link>
          </li>

          <li>
            <Link
              to="/sellers"
              className="hover:text-[#D4A373] transition duration-300"
            >
              Best Sellers
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="hover:text-[#D4A373] transition duration-300"
            >
              Contact
            </Link>
          </li>

        </ul>

        {/* Sign In Button */}
        <button className="bg-[#6F4E37] hover:bg-[#A67C52] text-white px-5 py-2 rounded-lg font-semibold transition duration-300">
          Sign In
        </button>

      </div>
    </nav>
  
    
    
    </>
  )
}

export default Navbar