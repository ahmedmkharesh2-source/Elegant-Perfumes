import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./contxts/CartContext";
import Navbar from "./components/Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import SignUp from "./SignUp";
import ProductDetail from "./ProductDetail";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Footer from "./components/Footer";
import ScrollToTop from "./ScrollToTop";
import "./Css/Style.css";

const App = () => {
  return (
    <CartProvider>
      <ScrollToTop />
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;