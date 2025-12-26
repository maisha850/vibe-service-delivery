import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' },
  // include credentials if you later enable cookie auth:
  // withCredentials: true
})

// auto-logout on 401
api.interceptors.response.use(
  res => res,
  err => {
    const status = err.response?.status
    if (status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      try { window.dispatchEvent(new Event('auth')) } catch(e){}
    }
    return Promise.reject(err)
  }
)

export default api
