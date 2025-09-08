import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      api.defaults.headers.Authorization = `Bearer ${token}`
      // Decodificar o token JWT para obter informações do usuário
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        setUser({
          id: payload.sub,
          email: payload.email,
          isAdmin: payload.isAdmin || false
        })
      } catch (error) {
        console.error('Erro ao decodificar token:', error)
      }
    }
    setLoading(false)
  }, [token])

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      const { accessToken } = response.data
      
      setToken(accessToken)
      localStorage.setItem('token', accessToken)
      api.defaults.headers.Authorization = `Bearer ${accessToken}`
      
      // Decodificar o token para obter informações do usuário
      const payload = JSON.parse(atob(accessToken.split('.')[1]))
      setUser({
        id: payload.sub,
        email: payload.email,
        isAdmin: payload.isAdmin || false
      })
      
      return { success: true }
    } catch (error) {
      console.error('Erro no login:', error)
      return { 
        success: false, 
        error: error.response?.data?.error || 'Erro no login' 
      }
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    delete api.defaults.headers.Authorization
  }

  const value = {
    user,
    token,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}