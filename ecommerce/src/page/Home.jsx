import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/productCard";
import Loader from "../components/Loader";

const Home = () => {
  const { products, loading, error } = useProducts();

  const featuredProducts = products.slice(0, 4);

  return (
    <div>

      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-20 px-5">

        <div className="max-w-7xl mx-auto">

          <h1 className="text-4xl md:text-6xl font-bold">
            Discover Amazing Products
          </h1>

          <p className="mt-5 text-lg text-indigo-100">
            Find your favorite products at the best prices.
          </p>

          <Link
            to="/products"
            className="inline-block mt-7 bg-white text-indigo-600 px-7 py-3 rounded-lg font-bold"
          >
            Shop Now
          </Link>

        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-5 py-16">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">
            Featured Products
          </h2>

          <Link to="/products" className="text-indigo-600 font-semibold">
            View All →
          </Link>

        </div>

        {loading && <Loader />}

        {error && (
          <p className="text-red-500">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        )}

      </section>
    </div>
  );
};

export default Home;