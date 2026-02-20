import AsyncStorage from '@react-native-async-storage/async-storage'
import { createContext, useState, ReactNode, useEffect } from 'react'
import api from '../services/api'

interface User {
  name: string
  email: string
  phone: string
  avatarUrl: string
}
interface AuthContextData {
  isUserLogged: boolean | null
  user: User | null
  logIn: (login: string, password: string) => Promise<void>
  logOut: (token: string) => Promise<void>
  // logOut: () => Promise<void>
  // loading: boolean
}

interface AuthContextProviderProps {
  children: ReactNode
}

export const AuthContext = createContext({} as AuthContextData)

export function AuthContextProvider({ children }: AuthContextProviderProps) {
  const [isUserLogged, setIsUserLogged] = useState<boolean | null>(null)
  const [user, setUser] = useState<User | null>(null)

  const logIn = async (login: string, senha: string) => {
    try {
      const reqBody = { login, password: senha }
      console.log('[PEDRONCHIS] ~ Corpo da request de login: ', reqBody)
      const response = await api.post('auth/person-auth/login', reqBody)
      if (response.data.header.success) {
        setIsUserLogged(true)
        const {
          name,
          main_phone_contact_value,
          main_mail_contact_value,
          main_avatar_url,
        } = response.data.body.person
        const responseUser = {
          name,
          email: main_mail_contact_value,
          phone: main_phone_contact_value,
          avatarUrl: main_avatar_url,
        }
        setUser(responseUser)
        console.log('[PEDRONCHIS] ~ resposta ok: ')
        await AsyncStorage.setItem(
          '@token',
          response.data.body.usrtkn.jwt_token,
        )
      }
    } catch (error) {
      console.log('[PEDRONCHIS] ~ erro de requisição:', error)
    }
  }

  const logOut = async (token: string) => {
    try {
      await api.delete('auth/person-auth/logout', {
        headers: { Authorization: `Bearer ${token}` },
      })

      await AsyncStorage.removeItem('@token')
      setIsUserLogged(false)
      setUser(null)
    } catch (error) {
      console.log('Erro no logout:', error)
    }
  }

  useEffect(() => {
    const checkToken = (token: string) => {
      console.log('token salvo no storage agora: ', token)
      api
        .post('auth/person-auth/is-auth', null, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((response) => {
          if (response.data.header.success) {
            const { person } = response.data.body
            setIsUserLogged(true)
            const responseUser = {
              name: person.name as string,
              email: person.main_mail_contact_value as string,
              phone: person.main_phone_contact_value as string,
              avatarUrl: person.main_avatar_url as string,
            }
            setUser(responseUser)
            console.log('[REQUISICAO CHECKTOKEN] Usuario: ', responseUser)
          }
        })
        .catch((error) => {
          setIsUserLogged(false)
          console.log('[PEDRONCHIS] ~ requisição falhou: ', error)
        })
    }
    AsyncStorage.getItem('@token').then((storedToken) => {
      if (!storedToken) {
        setIsUserLogged(false)
        return
      }
      checkToken(storedToken)
    })
  }, [])

  return (
    <AuthContext.Provider value={{ isUserLogged, user, logIn, logOut }}>
      {children}
    </AuthContext.Provider>
  )
}
