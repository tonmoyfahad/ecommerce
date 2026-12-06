import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Store } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-bold text-indigo-600 flex items-center gap-2"
        >
          <Store />
          ShopZone
        </Link>

        <div className="flex items-center gap-6 font-medium text-gray-700">

          <NavLink to="/">Home</NavLink>

          <NavLink to="/products">Products</NavLink>

          <Link to="/cart" className="relative">
            <ShoppingCart size={25} />

            <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs rounded-full px-2 py-1">
              {totalItems}
            </span>
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;