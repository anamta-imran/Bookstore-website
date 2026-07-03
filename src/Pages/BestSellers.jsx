import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const BestSellers = () => {
  return (
    <>
<Navbar/>

    <section className="min-h-screen bg-[#F2E8DC] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-[#6F4E37]">
            📚 Best Sellers
          </h1>

          <p className="mt-4 text-gray-700 text-lg max-w-2xl mx-auto">
            Explore the books loved by thousands of readers around the world.
            Discover timeless classics, inspiring stories, and modern
            bestsellers all in one place.
          </p>
        </div>

        {/* Cards */}
        <div className="flex flex-wrap justify-center gap-8">

          {/* Book 1 */}
          <div className="w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition">
            <img
              src="./atomic.jpg"
              className="w-full h-80 object-cover"
            />

            <div className="p-5">
              <span className="bg-[#D4A373] text-white px-3 py-1 rounded-full text-sm">
                Best Seller
              </span>

              <h2 className="text-2xl font-bold mt-4 text-[#6F4E37]">
                Atomic Habits
              </h2>

              <p className="text-gray-600 mt-3">
                Build good habits and break bad ones with practical strategies.
              </p>

              <button className="mt-6 w-full bg-[#6F4E37] hover:bg-[#8B5E3C] text-white py-3 rounded-xl">
                Read More
              </button>
            </div>
          </div>

          {/* Book 2 */}
          <div className="w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition">
            <img
              src="./money.jpg"
              className="w-full h-80 object-cover"
            />

            <div className="p-5">
              <span className="bg-[#D4A373] text-white px-3 py-1 rounded-full text-sm">
                Best Seller
              </span>

              <h2 className="text-2xl font-bold mt-4 text-[#6F4E37]">
                The Psychology of Money
              </h2>

              <p className="text-gray-600 mt-3">
                Learn how people think about money and wealth.
              </p>

              <button className="mt-6 w-full bg-[#6F4E37] hover:bg-[#8B5E3C] text-white py-3 rounded-xl">
                Read More
              </button>
            </div>
          </div>

          {/* Book 3 */}
          <div className="w-72 bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition">
            <img
              src="./alchemist2.jpg"
              className="w-full h-80 object-cover"
            />

            <div className="p-5">
              <span className="bg-[#D4A373] text-white px-3 py-1 rounded-full text-sm">
                Best Seller
              </span>

              <h2 className="text-2xl font-bold mt-4 text-[#6F4E37]">
                The Alchemist
              </h2>

              <p className="text-gray-600 mt-3">
                A magical journey of dreams, hope, and destiny.
              </p>

              <button className="mt-6 w-full bg-[#6F4E37] hover:bg-[#8B5E3C] text-white py-3 rounded-xl">
                Read More
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
 <Footer/>
    </>
  )
}

export default BestSellers