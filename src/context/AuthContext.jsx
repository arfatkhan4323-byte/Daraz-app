import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const signup = (email, password) => {
    const newUser = { email }
    localStorage.setItem("user", JSON.stringify(newUser))
    setUser(newUser)
  }

  const login = (email, password) => {
    const savedUser = JSON.parse(localStorage.getItem("user"))
    if (savedUser && savedUser.email === email) {
      setUser(savedUser)
      return true
    }
    return false
  }

  const logout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
