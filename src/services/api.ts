import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'
// import AsyncStorage from '@react-native-async-storage/async-storage'

const apiUrl = process.env.EXPO_PUBLIC_API_URL
const appKey = process.env.EXPO_PUBLIC_APP_KEY

console.log('API REQUISITION: ', {
  apiUrl: process.env.EXPO_PUBLIC_API_URL,
  appKey,
})

const api = axios.create({
  baseURL: apiUrl,
  headers: {
    Appkey: appKey,
  },
})

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     if (error.response?.status === 401) {
//       // Aqui você pode chamar signOut() ou redirecionar
//       console.log('Token inválido/expirado')
//     }
//     return Promise.reject(error)
//   },
// )

export default api
