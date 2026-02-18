import { useContext, useState } from 'react'
import { TextInput, View, Text, Button } from 'react-native'

import { AuthContext } from '../src/context/AuthContext'

export function Login() {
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
