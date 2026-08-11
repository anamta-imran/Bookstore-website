import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import Books from "./Pages/Books";
import Contact from "./Pages/Contact";
import BestSellers from "./Pages/BestSellers";
import Catogries from "./Pages/Catogries";
import BookDetails from "./Pages/BookDetails";
import Cart from "./Pages/Cart";
import books from "./data/books";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home books={books} />} />
        <Route path="/books" element={<Books books={books} />} />
        <Route path="/books/:id" element={<BookDetails books={books} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/sellers" element={<BestSellers books={books} />} />
        <Route path="/catogries" element={<Catogries />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
}

export default App;
