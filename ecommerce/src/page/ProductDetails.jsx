import { useParams, Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();

  const { products, loading, error } = useProducts();

  const { addToCart } = useCart();

  // Find Product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (loading) return <Loader />;

  if (error) {
    return <p className="text-center py-20 text-red-500">{error}</p>;
  }

  if (!product) {
    return (
      <div className="text-center py-20">

        <h2 className="text-2xl font-bold">
          Product Not Found!
        </h2>

        <Link
          to="/products"
          className="text-indigo-600 mt-4 inline-block"
        >
          Back to Products
        </Link>

      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-16">

      <div className="bg-white rounded-xl shadow-sm p-8 grid md:grid-cols-2 gap-12">

        <div className="flex justify-center items-center">

          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain"
          />

        </div>

        <div>

          <p className="text-indigo-600 uppercase text-sm font-semibold">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold mt-4">
            {product.title}
          </h1>

          <p className="text-gray-500 mt-5 leading-7">
            {product.description}
          </p>

          <p className="text-3xl font-bold text-indigo-600 mt-7">
            ${product.price}
          </p>

          <p className="mt-3 text-yellow-500">
            ⭐ {product.rating?.rate} / 5
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg mt-8"
          >
            Add To Cart
          </button>

          <Link
            to="/cart"
            className="block text-indigo-600 mt-5"
          >
            Go to Cart →
          </Link>

        </div>

      </div>

    </section>
  );
};

export default ProductDetails;