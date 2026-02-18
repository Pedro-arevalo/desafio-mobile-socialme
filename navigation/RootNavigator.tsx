import { useContext } from 'react'
import { AuthContext } from '../src/context/AuthContext'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { Login } from '../screens/Login'
import { Perfil } from '../screens/Perfil'
import { Crud } from '../screens/Crud'

const Stack = createNativeStackNavigator()

export function RootNavigator() {
  const { isUserLogged } = useContext(AuthContext)

  console.log('[PEDRONCHIS] ~ Existe usuário logado? R: ', isUserLogged)

  return (
    <Stack.Navigator>
      {isUserLogged ? (
        <>
          <Stack.Screen name="perfil" component={Perfil} />
          <Stack.Screen name="crud" component={Crud} />
        </>
      ) : (
        <Stack.Screen name="login" component={Login} />
      )}
    </Stack.Navigator>
  )
}
