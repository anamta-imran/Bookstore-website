import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Book from "../components/Book";

const Books = (props) => {
  const {books}= props;
  return (
    <>
      <Navbar />
      <Book data={books}/>
      <Footer />
    </>
  );
};

export default Books;
