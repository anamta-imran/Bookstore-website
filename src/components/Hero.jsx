import React from 'react'

const Hero = () => {
  return (
    <>
    <section className="bg-[#F2E8DC] min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <span className="bg-[#D4A373] text-white px-4 py-2 rounded-full text-sm font-semibold">
            📚 Welcome to BookVerse
          </span>

          <h1 className="text-6xl font-extrabold text-[#6F4E37] leading-tight mt-6">
            Discover Your
            <span className="text-[#A67C52]"> Next Favorite </span>
            Book
          </h1>

          <p className="text-gray-700 text-lg mt-6 leading-8 max-w-lg">
            Explore thousands of books across every genre. From timeless
            classics to modern bestsellers, your next great read starts here.
          </p>

          <div className="flex gap-5 mt-10">
            <button className="bg-[#6F4E37] hover:bg-[#8B5E3C] text-white px-8 py-4 rounded-xl font-semibold transition">
              Browse Books
            </button>

            <button className="border-2 border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white px-8 py-4 rounded-xl font-semibold transition">
              Best Sellers
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-14">
            <div>
              <h2 className="text-3xl font-bold text-[#6F4E37]">12K+</h2>
              <p className="text-gray-600">Books</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#6F4E37]">8K+</h2>
              <p className="text-gray-600">Readers</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-[#6F4E37]">500+</h2>
              <p className="text-gray-600">Authors</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <img
            src="./hero2.png"
            alt="Books"
            className="w-520px drop-shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

      </div>
    </section>
  

    
    </>
  )
}

export default Hero