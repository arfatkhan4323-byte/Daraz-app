import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

const Navbar = () => {
  const { cart } = useCart()

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-primary">
        ShopMart
      </Link>

      {/* Right side buttons */}
      <div className="flex items-center gap-4">

        {/* Cart */}
        <Link to="/cart" className="relative px-3 py-1 font-medium text-black">
          Cart 🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

        {/* Login */}
        <Link
          to="/login"
          className= "px-3 py-1 bg-primary text-black rounded hover:bg-orange-600 transition"
        >
          Login
        </Link>

        
        <Link
          to="/signup"
          className="px-3 py-1 bg-primary text-black rounded hover:bg-orange-600 transition"
        >
          Sign Up
        </Link>

      </div>
    </nav>
  )
}

export default Navbar
