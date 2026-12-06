import { useState } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/productCard";
import Loader from "../components/Loader";

const Products = () => {
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // Category List
  const categories = [
    "all",
    ...new Set(products.map((item) => item.category)),
  ];

  // Search and Filter
  const filteredProducts = products.filter((product) => {

    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-bold mb-8">
        All Products
      </h1>

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-3 flex-1 outline-indigo-500"
        />

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-3 outline-indigo-500"
        >

          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "all" ? "All Categories" : item}
            </option>
          ))}

        </select>
      </div>

      {loading && <Loader />}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          <p className="mb-5 text-gray-500">
            Showing {filteredProducts.length} products
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

          {filteredProducts.length === 0 && (
            <p className="text-center py-16 text-gray-500">
              No products found!
            </p>
          )}
        </>
      )}

    </section>
  );
};

export default Products;