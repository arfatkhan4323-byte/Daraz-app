import { products } from "../data/products"
import ProductCard from "../components/ProductCard"

const Home = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Latest Products 🔥</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map ((p, index) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

export default Home
