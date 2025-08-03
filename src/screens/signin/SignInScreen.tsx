// src/screens/LoginScreen.tsx
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { SafeAreaView } from 'react-native-safe-area-context'

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo de 6 caracteres'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function SignInScreen() {
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  function onSubmit(data: LoginFormData) {
    Alert.alert('Login realizado', `Bem-vindo, ${data.email}!`)
  }

  return (
    <SafeAreaView className="flex-1 bg-white px-6 justify-center">
      <View className="mb-12">
        <Text className="text-3xl font-bold text-primary mb-2">Bem-vindo 👋</Text>
        <Text className="text-gray-500 text-base">Faça login para continuar</Text>
      </View>

      <View className="space-y-4">
        <View>
          <TextInput
            placeholder="Email"
            className="bg-gray-100 rounded-xl p-4 text-base"
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={(text) => setValue('email', text)}
          />
          {errors.email && (
            <Text className="text-red-500 text-sm mt-1">{errors.email.message}</Text>
          )}
        </View>

        <View>
          <TextInput
            placeholder="Senha"
            className="bg-gray-100 rounded-xl p-4 text-base"
            secureTextEntry
            onChangeText={(text) => setValue('password', text)}
          />
          {errors.password && (
            <Text className="text-red-500 text-sm mt-1">{errors.password.message}</Text>
          )}
        </View>
      </View>

      <TouchableOpacity
        className="bg-primary rounded-xl p-4 mt-8"
        onPress={handleSubmit(onSubmit)}
      >
        <Text className="text-white text-center font-semibold text-base">Entrar</Text>
      </TouchableOpacity>

      <Text className="text-center text-gray-400 text-sm mt-4">
        Esqueceu a senha?
      </Text>
    </SafeAreaView>
  )
}
