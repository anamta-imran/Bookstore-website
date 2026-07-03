import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Book from "../components/Book";
import Footer from "../components/Footer";

function Home(props) {
  const { books } = props;
  return (
    <>
      <Navbar />
      <Hero />
      <Book data={books} />
      <Footer />
    </>
  );
}

export default Home;
