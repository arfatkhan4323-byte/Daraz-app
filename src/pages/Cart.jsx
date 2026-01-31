import { useCart } from "../context/CartContext"

const Cart = () => {
  const { cart, removeFromCart, updateQty, totalPrice } = useCart()

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Your Cart 🛍️</h1>

      {cart.length === 0 && <p>No items in cart</p>}

      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded shadow flex flex-col md:flex-row items-center gap-4"
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 object-cover rounded"
            />

            {/* Product Details */}
            <div className="flex-1">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-primary font-bold">Rs {item.price}</p>
            </div>

            {/* Quantity Input */}
            <input
              type="number"
              value={item.qty}
              min="1"
              className="border w-16 p-1 rounded text-center"
              onChange={(e) => updateQty(item.id, Number(e.target.value))}
            />

            {/* Remove Button */}
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 font-semibold"
            >
              Remove ❌
            </button>
          </div>
        ))}
      </div>

      {/* Total Price */}
      <h2 className="text-xl font-bold mt-6">
        Total: Rs {totalPrice}
      </h2>
    </div>
  )
}

export default Cart
