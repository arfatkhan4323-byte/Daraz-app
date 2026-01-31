import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

const Signup = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    signup(email, password)
    navigate("/")
  }

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl w-80 shadow">
        <h2 className="text-2xl font-semibold mb-4">Create Account</h2>
            
            
            <input type="text"
              placeholder="Full Name"
              className="w-full mb-4 p-3 border rounded" />
        
        
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-primary text-black py-2 rounded border hover:bg-orange-400 bg-gray-700">
          Sign Up
        </button>
      </form>
    </div>
  )
}

export default Signup
