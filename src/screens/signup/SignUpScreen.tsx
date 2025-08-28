import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerUser } from '../../services/user-service'
import { useAuthStore } from '../../store/authStore'
import { Ionicons } from '@expo/vector-icons'

const schema = z.object({
  name: z.string().min(2, 'Digite seu nome completo'),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Mínimo de 8 caracteres'),
  confirmPassword: z.string().min(8, 'Mínimo de 8 caracteres'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não conferem',
  path: ['confirmPassword'],
})

type FormData = z.infer<typeof schema>

export default function SignUpScreen() {
  const navigation = useNavigation()
  const setToken = useAuthStore((s) => s.setToken)

  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  async function onSubmit({ name, email, password }: FormData) {
    try {
      const res = await registerUser(name.trim(), email.trim().toLowerCase(), password)
      setToken(res.token)
      // Redireciona para Home e limpa stack
      navigation.reset({ index: 0, routes: [{ name: 'Home' as never }] })
    } catch (err: any) {
      Alert.alert('Erro ao cadastrar', err?.response?.data?.message || 'Tente novamente.')
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white px-6">
      {/* Cabeçalho */}
      <View className="items-center mt-10 mb-8">
        <Text className="text-3xl font-extrabold text-primary text-center">Crie sua conta</Text>
        <Text className="text-gray-500 mt-1 text-center">Preencha seus dados para começar</Text>
      </View>

      {/* Formulário */}
      <View>
        {/* Nome */}
        <Text className="text-gray-700 mb-2">Nome</Text>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="bg-gray-100 rounded-xl p-4 text-base mb-1"
              placeholder="Seu nome completo"
              value={value}
              onChangeText={onChange}
              autoCapitalize="words"
            />
          )}
        />
        {errors.name && <Text className="text-red-500 mb-3">{errors.name.message}</Text>}

        {/* Email */}
        <Text className="text-gray-700 mb-2 mt-1">Email</Text>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <TextInput
              className="bg-gray-100 rounded-xl p-4 text-base mb-1"
              placeholder="voce@email.com"
              value={value}
              onChangeText={onChange}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          )}
        />
        {errors.email && <Text className="text-red-500 mb-3">{errors.email.message}</Text>}

        {/* Senha */}
        <Text className="text-gray-700 mb-2 mt-1">Senha</Text>
        <View className="relative">
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="bg-gray-100 rounded-xl p-4 text-base pr-12"
                placeholder="Mínimo de 8 caracteres"
                value={value}
                onChangeText={onChange}
                secureTextEntry={!showPass}
                autoCapitalize="none"
              />
            )}
          />
          <TouchableOpacity
            className="absolute right-3 top-1/2 -mt-4"
            onPress={() => setShowPass((s) => !s)}
          >
            <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={22} color="#6B7280" />
          </TouchableOpacity>
        </View>
        {errors.password && <Text className="text-red-500 mb-3">{errors.password.message}</Text>}

        {/* Confirmar senha */}
        <Text className="text-gray-700 mb-2 mt-1">Confirmar senha</Text>
        <View className="relative">
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="bg-gray-100 rounded-xl p-4 text-base pr-12"
                placeholder="Repita sua senha"
                value={value}
                onChangeText={onChange}
                secureTextEntry={!showConfirm}
                autoCapitalize="none"
              />
            )}
          />
          <TouchableOpacity
            className="absolute right-3 top-1/2 -mt-4"
            onPress={() => setShowConfirm((s) => !s)}
          >
            <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={22} color="#6B7280" />
          </TouchableOpacity>
        </View>
        {errors.confirmPassword && (
          <Text className="text-red-500 mb-3">{errors.confirmPassword.message}</Text>
        )}
      </View>

      {/* Botão */}
      <TouchableOpacity
        className={`bg-primary rounded-xl p-4 mt-8 items-center ${isSubmitting ? 'opacity-50' : ''}`}
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      >
        <Text className="text-white font-semibold text-base">
          {isSubmitting ? 'Criando conta...' : 'Criar conta'}
        </Text>
      </TouchableOpacity>

      {/* Link para login */}
      <View className="items-center mt-4 mb-8">
        <Text className="text-gray-500">
          Já tem uma conta?{' '}
          <Text className="text-primary font-semibold" onPress={() => navigation.navigate('SignIn' as never)}>
            Entrar
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  )
}
