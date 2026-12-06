import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {

  const { cart, totalPrice } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    alert("Your order has been placed successfully!");
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-24">

        <h2 className="text-2xl font-bold">
          Your Cart is Empty!
        </h2>

        <Link
          to="/products"
          className="text-indigo-600 mt-4 inline-block"
        >
          Shop Now
        </Link>

      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Customer Form */}

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm space-y-5"
        >

          <h2 className="text-xl font-bold">
            Customer Information
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Delivery Address"
            required
            className="w-full border p-3 rounded-lg"
            rows="4"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold"
          >
            Place Order
          </button>

        </form>

        {/* Order Summary */}

        <div className="bg-white p-6 rounded-xl shadow-sm">

          <h2 className="text-xl font-bold mb-6">
            Order Summary
          </h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-3 border-b py-4"
            >

              <p className="text-gray-600">
                {item.title.slice(0, 25)} × {item.quantity}
              </p>

              <p className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

            </div>
          ))}

          <div className="flex justify-between font-bold text-xl mt-6">

            <span>Total</span>

            <span>${totalPrice.toFixed(2)}</span>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Checkout;