import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./page/Home";
import Products from "./page/Products";
import ProductDetails from "./page/ProductDetails";
import Cart from "./page/Cart";
import Checkout from "./page/Checkout";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route
          path="*"
          element={
            <h1 className="text-center py-20 text-3xl">
              404 - Page Not Found
            </h1>
          }
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;