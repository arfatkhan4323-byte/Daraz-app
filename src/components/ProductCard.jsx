import { useCart } from "../context/CartContext"

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition flex justify-evenly flex-row md:flex-col items-center gap-2 mt-8 md:mt-0 object-fit">
      <img src={product.image} alt={product.title}
        className="w-23 h-full object-cover rounded "
       />

      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p className="text-primary font-bold">Rs {product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-3 bg-primary text-black px-3 py-2 rounded w-full cursor-pointer hover:bg-orange-500 bg-blue-600"
      >
        Add to Cart 🛒
      </button>
    </div>
  )
}

export default ProductCard
