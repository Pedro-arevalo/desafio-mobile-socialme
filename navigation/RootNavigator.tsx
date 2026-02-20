import { useContext } from 'react'
import { AuthContext } from '../src/context/AuthContext'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { Login } from '../screens/Login'
import { MenuTabs } from './MenuTabs'

const Stack = createNativeStackNavigator()

export function RootNavigator() {
  const { isUserLogged } = useContext(AuthContext)

  console.log('[PEDRONCHIS] ~ Existe usuário logado? R: ', isUserLogged)

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {isUserLogged ? (
        <Stack.Screen name="menu" component={MenuTabs} />
      ) : (
        // {/* <Stack.Screen name="crud" component={Crud} /> */}
        <Stack.Screen name="login" component={Login} />
      )}
    </Stack.Navigator>
  )
}
