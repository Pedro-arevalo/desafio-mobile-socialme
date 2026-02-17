import { useContext, useState } from 'react'
import { StyleSheet, Text, View, TextInput, Button } from 'react-native'

import { AuthContext, AuthContextProvider } from './src/context/AuthContext'

import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

const Stack = createNativeStackNavigator()

const Login = () => {
  const { logIn } = useContext(AuthContext)
  const [loginCpf, setLoginCpf] = useState('')
  const [password, setPassword] = useState('')

  return (
    <View>
      <Text>Login</Text>
      <TextInput
        placeholder="CPF"
        onChangeText={(text) => {
          setLoginCpf(text)
        }}
      />
      <TextInput
        placeholder="Senha"
        onChangeText={(text) => {
          setPassword(text)
        }}
      />
      <Button
        title="Acesso"
        onPress={() => {
          logIn(loginCpf, password)
        }}
      />
    </View>
  )
}

const Perfil = () => {
  return (
    <View>
      <Text>Perfil</Text>
    </View>
  )
}

const Crud = () => {
  return (
    <View>
      <Text>CRUD</Text>
    </View>
  )
}

export default function App() {
  return (
    <AuthContextProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="login" component={Login} />
          <Stack.Screen name="perfil" component={Perfil} />
          <Stack.Screen name="crud" component={Crud} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContextProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
})
