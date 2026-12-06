import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {

  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="text-center py-24">

        <h1 className="text-3xl font-bold">
          Your Cart is Empty!
        </h1>

        <Link
          to="/products"
          className="inline-block bg-indigo-600 text-white px-7 py-3 rounded-lg mt-6"
        >
          Shop Now
        </Link>

      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="space-y-5">

        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-xl shadow-sm flex flex-col sm:flex-row items-center gap-6"
          >

            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 object-contain"
            />

            <div className="flex-1">

              <h2 className="font-bold">
                {item.title}
              </h2>

              <p className="text-indigo-600 font-bold mt-2">
                ${item.price}
              </p>

            </div>

            <div className="flex items-center gap-4">

              <button
                onClick={() => updateQuantity(item.id, -1)}
                className="bg-gray-200 px-3 py-1 rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => updateQuantity(item.id, 1)}
                className="bg-gray-200 px-3 py-1 rounded"
              >
                +
              </button>

            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 font-semibold"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm mt-8 text-right">

        <h2 className="text-2xl font-bold">
          Total: ${totalPrice.toFixed(2)}
        </h2>

        <Link
          to="/checkout"
          className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg mt-5"
        >
          Proceed to Checkout
        </Link>

      </div>

    </section>
  );
};

export default Cart;