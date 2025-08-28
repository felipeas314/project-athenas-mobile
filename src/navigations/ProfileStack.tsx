import { createNativeStackNavigator } from '@react-navigation/native-stack'
import ProfileScreen from '../screens/profile/ProfileScreen'
import ProfileResetPasswordScreen from '../screens/profile-reset-password/ProfileResetPasswordScreen'

const Stack = createNativeStackNavigator()

export function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="ProfileResetPassword" component={ProfileResetPasswordScreen} />
    </Stack.Navigator>
  )
}
