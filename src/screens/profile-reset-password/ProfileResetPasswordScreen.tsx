// src/screens/LoginScreen.tsx
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProfileResetPasswordScreen() {


  return (
    <SafeAreaView className="flex-1 bg-white px-6 justify-center">
      <View className="mb-12">
        <Text className="text-3xl font-bold text-primary mb-2">Profile Reset Password</Text>
      </View>
    </SafeAreaView>
  )
}
