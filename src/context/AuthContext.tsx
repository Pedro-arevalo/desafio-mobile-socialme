import { createContext, useState, ReactNode, useEffect } from 'react'
import api from '../services/api'

interface AuthContextData {
  // authenticated: boolean
  // user: any | null
  logIn: (login: string, password: string) => Promise<void>
  // logOut: () => Promise<void>
  // loading: boolean
}

interface AuthContextProviderProps {
  children: ReactNode
}

export const AuthContext = createContext({} as AuthContextData)

export function AuthContextProvider({ children }: AuthContextProviderProps) {
  // const [token, setToken] = useState<string | null>(null)
  // const [user, setUser] = useState<any | null>(null)
  // const [loading, setLoading] = useState(false)

  const logIn = async (login: string, senha: string) => {
    try {
      const reqBody = { login, password: senha }
      console.log('[PEDRONCHIS] ~ Corpo da request de login: ', reqBody)
      const response = await api.post('auth/person-auth/login', reqBody)
      if (response) {
        const {
          name,
          main_phone_contact_value,
          main_mail_contact_value,
          main_avatar_url,
        } = response.data.body.person
        const user = {
          name,
          email: main_mail_contact_value,
          phone: main_phone_contact_value,
          avatarUrl: main_avatar_url,
        }
        console.log('[PEDRONCHIS] ~ resposta ok: ', user)
      }
    } catch (error) {
      console.log('[PEDRONCHIS] ~ erro de requisição:', error)
    }
  }

  return (
    <AuthContext.Provider value={{ logIn }}>{children}</AuthContext.Provider>
  )
}
