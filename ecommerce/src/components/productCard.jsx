import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-4">

      <Link to={`/product/${product.id}`}>
        <div className="h-48 flex justify-center items-center">

          <img
            src={product.image}
            alt={product.title}
            className="h-full max-w-full object-contain"
          />

        </div>

        <h3 className="font-semibold mt-4 text-gray-800 line-clamp-2 min-h-12">
          {product.title}
        </h3>
      </Link>

      <p className="text-indigo-600 font-bold text-xl mt-3">
        ${product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 flex justify-center items-center gap-2"
      >
        <ShoppingCart size={18} />
        Add To Cart
      </button>

    </div>
  );
};

export default ProductCard;