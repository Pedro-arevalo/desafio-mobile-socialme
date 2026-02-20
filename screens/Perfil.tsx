import { useContext } from 'react'
import { View, Text, Image, StyleSheet } from 'react-native'

import { AuthContext } from '../src/context/AuthContext'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Ionicons } from '@expo/vector-icons'

export function Perfil() {
  const { user, logOut } = useContext(AuthContext)

  console.log('[AVATAR URL] ~', user?.avatarUrl)

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: user?.avatarUrl }}
        style={styles.avatar}
        resizeMode="cover" // ou "contain" se preferir
      />
      <Text style={styles.name}>{user?.name}</Text>

      {/* Cards de informação */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons name="mail-outline" size={22} color="#555" />
          <View style={styles.infoTextContainer}>
            <Text style={styles.label}>E-mail</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={22} color="#555" />
          <View style={styles.infoTextContainer}>
            <Text style={styles.label}>Telefone</Text>
            <Text style={styles.value}>{user?.phone}</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginLeft: 10,
    marginRight: 10,
  },
  avatar: {
    width: 120, // tamanho médio (ajuste se quiser: 80–120)
    height: 120,
    borderRadius: 50, // metade da largura/altura = círculo perfeito
    borderWidth: 2, // opcional: borda branca
    borderColor: '#fff', // ou sua cor principal
  },
  name: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 32,
    textTransform: 'capitalize',
  },
  infoCard: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoTextContainer: {
    marginLeft: 16,
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#777',
    marginBottom: 4,
  },
  value: {
    textTransform: 'lowercase',
    fontSize: 17,
    color: '#222',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 4,
  },
})
