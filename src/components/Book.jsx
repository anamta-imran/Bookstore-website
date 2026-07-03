import React from 'react'
import Card from './Card';

const Book = (props) => {
    const {data} = props;
  return (
    <>
    
     <div className="bg-[#F2E8DC] flex gap-6 flex-wrap justify-center p-30">
      {data
        .filter((book) => book.rating)
        .map((book) => (
          <div key={book.id}>
            <Card 
            title={book.title} 
            author={book.author}
            genre={book.genre}
            price={book.price}
            rating={book.rating}
            image={book.image}
            description={book.description}
            />
            {/* <h1>{book.title}</h1>
            <p>{book.year}</p> */}
          </div>
          
        ))}
        </div>
    </>
  )
}

export default Book