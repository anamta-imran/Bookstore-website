import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Book from "./components/Book";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Books from "./Pages/Books";
import Contact from "./Pages/Contact";
import BestSellers from "./Pages/BestSellers";
import Catogries from "./Pages/Catogries"
import { Route, Routes } from "react-router-dom";


function App() {
  let books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self Help",
      price: 1500,
      rating: 4.9,
      image: "/atomic.jpg",
      description: "Build good habits and break bad ones.",
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      price: 1200,
      rating: 4.8,
      image: "/alchemist2.jpg",
      description: "A journey to discover your personal legend.",
    },
    {
      id: 3,
      title: "Harry Potter",
      author: "J.K. Rowling",
      genre: "Fantasy",
      price: 1800,
      rating: 4.9,
      image: "/harry.jpg",
      description: "The magical adventure of a young wizard.",
    },
    {
      id: 4,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      genre: "Finance",
      price: 1300,
      rating: 4.7,
      image: "./richdad.jpg",
      description: "Learn the basics of money and investing.",
    },
    {
      id: 5,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      genre: "Finance",
      price: 1600,
      rating: 4.8,
      image: "./money.jpg",
      description: "Understand how people think about money.",
    },
    {
      id: 6,
      title: "Think and Grow Rich",
      author: "Napoleon Hill",
      genre: "Self Help",
      price: 1400,
      rating: 4.6,
      image: "/grow.jpg",
      description: "Classic lessons on success and wealth.",
    },
    {
      id: 7,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      genre: "Fantasy",
      price: 1700,
      rating: 4.8,
      image: "./hobbit.jpg",
      description: "A thrilling adventure in Middle-earth.",
    },
    {
      id: 8,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      genre: "Romance",
      price: 1100,
      rating: 4.7,
      image: "./pride.jpg",
      description: "A timeless romantic classic.",
    },
    {
      id: 9,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      genre: "Thriller",
      price: 1900,
      rating: 4.8,
      image: "./silent.jpg",
      description: "A psychological thriller full of twists.",
    },
  ];

  return (
    <>
      <Routes>
        <Route path="/" element={<Home books={books} />} />
        <Route path="/books" element={<Books books={books} />} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/sellers" element={<BestSellers/>}/>
        <Route path="/catogries" element={<Catogries/>}/>
      </Routes>
    </>
  );
}

export default App;
