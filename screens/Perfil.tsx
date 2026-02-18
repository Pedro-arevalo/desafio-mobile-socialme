import { useContext } from 'react'
import { View, Text } from 'react-native'

import { AuthContext } from '../src/context/AuthContext'

export function Perfil() {
  const { user } = useContext(AuthContext)

  console.log('[CONTEXTO EM PERFIL SCREEN] ~', user)

  return (
    <View>
      <Text>Perfil</Text>
      {user && <Text>Bem Vindo, {user.name}!</Text>}
    </View>
  )
}
