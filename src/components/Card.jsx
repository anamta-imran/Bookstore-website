import React from 'react'

const Card = (props) => {
     const { title, author, genre, price, rating, image, description } = props;



   
  return (
    <>
    <div className="w-80 bg-white rounded-2xl overflow-hidden shadow-lg border border-[#D4A373] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

  {/* Book Image */}
  <img
    src={image}
    alt={title}
    className="w-full h-64 object-cover"
  />

  {/* Content */}
  <div className="p-5">

    {/* Genre */}
    <span className="inline-block bg-[#D4A373] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
      {genre}
    </span>

    {/* Title */}
    <h2 className="text-2xl font-bold text-[#6F4E37] mb-2">
      {title}
    </h2>

    {/* Author */}
    <p className="text-[#A67C52] font-medium mb-2">
      ✍️ {author}
    </p>

    {/* Price & Rating */}
    <div className="flex justify-between items-center mb-4">
      <span className="text-lg font-bold text-[#6F4E37]">
        Rs. {price}
      </span>

      <span className="text-yellow-500 font-semibold">
        ⭐ {rating}
      </span>
    </div>

    {/* Description */}
    <p className="text-gray-600 text-sm leading-6 mb-5">
      {description}
    </p>

    {/* Button */}
    <button className="w-full bg-[#6F4E37] hover:bg-[#A67C52] text-white py-3 rounded-xl font-semibold transition duration-300">
      📖 Read More
    </button>

  </div>
</div>
    </>
  )
}

export default Card