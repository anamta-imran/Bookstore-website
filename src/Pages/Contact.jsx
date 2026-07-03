import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Contact = () => {
 
  return (
    <>
<Navbar/>
    <section className="min-h-screen bg-[#F2E8DC] pt-28 pb-16">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#6F4E37]">
            📚 Contact BookVerse
          </h1>

          <p className="mt-4 text-gray-700 text-lg">
            We'd love to hear from you! Send us your questions, feedback, or book requests.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <form className="space-y-6">

            {/* Name */}
            <div>
              <label className="block text-[#6F4E37] font-semibold mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border-2 border-[#D4A373] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#A67C52]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[#6F4E37] font-semibold mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border-2 border-[#D4A373] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#A67C52]"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-[#6F4E37] font-semibold mb-2">
                Subject
              </label>

              <input
                type="text"
                placeholder="Book Inquiry"
                className="w-full border-2 border-[#D4A373] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#A67C52]"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-[#6F4E37] font-semibold mb-2">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Tell us how we can help you..."
                className="w-full border-2 border-[#D4A373] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#A67C52]"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-[#6F4E37] hover:bg-[#8B5E3C] text-white py-3 rounded-lg text-lg font-semibold transition duration-300"
            >
              📖 Send Message
            </button>

          </form>

          {/* Contact Info */}
          <div className="mt-10 border-t pt-6 border-[#D4A373]">
            <h2 className="text-2xl font-bold text-[#6F4E37] mb-4">
              Contact Information
            </h2>

            <p className="text-gray-700 mb-2">
              📧 support@bookverse.com
            </p>

            <p className="text-gray-700 mb-2">
              📞 +92 300 1234567
            </p>

            <p className="text-gray-700">
              📍 Karachi, Pakistan
            </p>
          </div>

        </div>

      </div>
    </section>
  <Footer/>
    </>
  )
}

export default Contact