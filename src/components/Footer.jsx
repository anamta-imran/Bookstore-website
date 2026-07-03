import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="bg-[#6F4E37] text-[#F8F5F2] mt-20">
  <div className="max-w-7xl mx-auto px-8 py-12">
    <div className="grid md:grid-cols-4 gap-10">

      {/* Logo */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <img
            src="./logo.jpg"
            alt="BookVerse"
            className="w-12 h-12 rounded-full border-2 border-[#D4A373]"
          />
          <h2 className="text-3xl font-bold">
            Book<span className="text-[#D4A373]">Verse</span>
          </h2>
        </div>

        <p className="text-[#E8D8C4] text-sm leading-6">
          Discover thousands of books from every genre. Read, explore, and
          enjoy your next favorite story.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-xl font-semibold text-[#D4A373] mb-5">
          Quick Links
        </h3>

        <ul className="space-y-3">
          <li><a href="#" className="hover:text-[#D4A373]">Home</a></li>
          <li><a href="#" className="hover:text-[#D4A373]">Books</a></li>
          <li><a href="#" className="hover:text-[#D4A373]">Categories</a></li>
          <li><a href="#" className="hover:text-[#D4A373]">Best Sellers</a></li>
        </ul>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-xl font-semibold text-[#D4A373] mb-5">
          Categories
        </h3>

        <ul className="space-y-3">
          <li>Fantasy</li>
          <li>Romance</li>
          <li>Self Help</li>
          <li>Finance</li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h3 className="text-xl font-semibold text-[#D4A373] mb-5">
          Contact
        </h3>

        <p className="mb-3">📧 support@bookverse.com</p>
        <p className="mb-5">📍 Karachi, Pakistan</p>

        
      </div>

    </div>

    <hr className="border-[#A67C52] my-8" />

    <div className="text-center text-[#E8D8C4]">
      © 2026 <span className="text-[#D4A373] font-semibold">BookVerse</span>.
      All Rights Reserved.
    </div>
  </div>
</footer>
    
    </>
  )
}

export default Footer