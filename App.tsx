import { AuthContextProvider } from './src/context/AuthContext'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { NavigationContainer } from '@react-navigation/native'
import { RootNavigator } from './navigation/RootNavigator'

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthContextProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </AuthContextProvider>
    </SafeAreaProvider>
  )
}
