import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Signup from "../pages/Signup"
import Cart from "../pages/Cart"   
import Dashboard from "../pages/Dashboard"
import ProtectedRoute from "../components/ProtectedRoute"

const AppRoutes = () => {
  return (
    
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route path="/cart" element={<Cart />} />
    </Routes>
   
  )
}

export default AppRoutes

