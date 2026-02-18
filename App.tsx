import { AuthContextProvider } from './src/context/AuthContext'

import { NavigationContainer } from '@react-navigation/native'
import { RootNavigator } from './navigation/RootNavigator'

export default function App() {
  return (
    <AuthContextProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthContextProvider>
  )
}
