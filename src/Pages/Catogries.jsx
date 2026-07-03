import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Catogries = () => {
     const catogries = [
    "📖 Fiction",
    "💕 Romance",
    "🧙 Fantasy",
    "🧠 Self Help",
    "💰 Finance",
    "💼 Business",
    "🕵️ Mystery",
    "🚀 Science Fiction",
    "❤️ Biography",
    "💻 Technology",
    "🎓 Education",
    "👧 Children's Books",
  ];
  return (
    <>
   <Navbar/>

    <section className="min-h-screen bg-[#F2E8DC] pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-[#6F4E37]">
            📚 Book Categories
          </h1>

          <p className="mt-4 text-gray-700 text-lg">
            Browse books by your favorite category and discover your next great read.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {catogries.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300 cursor-pointer border-2 border-transparent hover:border-[#D4A373]"
            >
              <h2 className="text-2xl font-bold text-[#6F4E37]">
                {category}
              </h2>

              <button className="mt-6 bg-[#6F4E37] hover:bg-[#8B5E3C] text-white px-6 py-2 rounded-lg transition">
                Explore
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
 
    <Footer/>
    </>
  )
}

export default Catogries