import { useContext, useState } from 'react'
import {
  TextInput,
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
} from 'react-native'

import { AuthContext } from '../src/context/AuthContext'

import { Ionicons } from '@expo/vector-icons'

export function Login() {
  const { logIn } = useContext(AuthContext)
  const [loginCpf, setLoginCpf] = useState('')
  const [password, setPassword] = useState('')
  const [secureText, setSecureText] = useState(true)

  return (
    <KeyboardAvoidingView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={60} color="#007AFF" />
        <Text style={styles.title}>Acesso ao Sistema</Text>
      </View>
      <View style={styles.formCard}>
        <View style={styles.inputWrapper}>
          <Ionicons
            name="card-outline"
            size={22}
            color="#555"
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="CPF"
            onChangeText={(text) => {
              setLoginCpf(text)
            }}
            style={styles.input}
            value={loginCpf}
            keyboardType="numeric"
            autoCapitalize="none"
            placeholderTextColor="#999"
          />
        </View>
        <View style={styles.inputWrapper}>
          <Ionicons
            name="lock-closed-outline"
            size={22}
            color="#555"
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="Senha"
            style={styles.input}
            value={password}
            onChangeText={(text) => {
              setPassword(text)
            }}
            secureTextEntry={secureText}
            autoCapitalize="none"
            placeholderTextColor="#999"
          />

          <TouchableOpacity
            onPress={() => setSecureText(!secureText)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={secureText ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#555"
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => {
            logIn(loginCpf, password)
          }}
        >
          <>
            <Ionicons name="log-in-outline" size={20} color="white" />
            <Text style={styles.loginButtonText}>Entrar</Text>
          </>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
  },
  formCard: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 20,
    paddingBottom: 8,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
  eyeIcon: {
    padding: 8,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 16,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
})
