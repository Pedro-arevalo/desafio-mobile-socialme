import { useContext } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'

import AsyncStorage from '@react-native-async-storage/async-storage'
import { AuthContext } from '../src/context/AuthContext'

import { Perfil } from '../screens/Perfil'
import { Contacts } from '../screens/Contacts'
import { ContactsContextProvider } from '../src/context/ContactsContext'

const Tab = createBottomTabNavigator()

export function MenuTabs() {
  const { logOut } = useContext(AuthContext)

  const handleLogout = async () => {
    AsyncStorage.getItem('@token').then((storedToken) => {
      storedToken && logOut(storedToken)
    })
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Avaliação SocialMe</Text>
          <TouchableOpacity
            onPress={() => {
              handleLogout()
            }}
            style={styles.logoutButton}
          >
            <Ionicons name="log-out-outline" size={24} color="white" />
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>
        <ContactsContextProvider>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#007AFF',
              tabBarInactiveTintColor: 'gray',
              tabBarStyle: { backgroundColor: '#fff' },
            }}
          >
            <Tab.Screen
              name="Perfil"
              component={Perfil}
              options={{
                tabBarLabel: 'Perfil',
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="person-outline" size={size} color={color} />
                ),
              }}
            />

            <Tab.Screen
              name="Crud"
              component={Contacts}
              options={{
                tabBarLabel: 'Contatos',
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="people-outline" size={size} color={color} />
                ),
              }}
            />
          </Tab.Navigator>
        </ContactsContextProvider>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    height: 60,
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10, // espaço para status bar
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  logoutText: {
    color: 'white',
    marginLeft: 6,
    fontSize: 16,
  },
})
