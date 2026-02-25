import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerUser } from '../../services/user-service'
import { useAuthStore } from '../../store/authStore'
import { Ionicons } from '@expo/vector-icons'
import DateTimePicker from '@react-native-community/datetimepicker'

const BRAZILIAN_STATES = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
]

const GRADES = [
  { value: '6ano', label: '6º Ano' },
  { value: '7ano', label: '7º Ano' },
  { value: '8ano', label: '8º Ano' },
  { value: '9ano', label: '9º Ano' },
  { value: '1medio', label: '1º Ano (Medio)' },
  { value: '2medio', label: '2º Ano (Medio)' },
  { value: '3medio', label: '3º Ano (Medio)' },
  { value: 'cursinho', label: 'Cursinho' },
  { value: 'superior', label: 'Ensino Superior' },
  { value: 'outro', label: 'Outro' },
]

const step1Schema = z
  .object({
    name: z.string().min(2, 'Digite seu nome completo'),
    email: z.string().email('Email invalido'),
    password: z.string().min(8, 'Minimo de 8 caracteres'),
    confirmPassword: z.string().min(8, 'Minimo de 8 caracteres'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas nao conferem',
    path: ['confirmPassword'],
  })

type Step1Data = z.infer<typeof step1Schema>

export default function SignUpScreen() {
  const navigation = useNavigation()
  const setAuthToken = useAuthStore((s) => s.setAuthToken)

  const [currentStep, setCurrentStep] = useState(1)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Step 1 data stored after validation
  const [step1Data, setStep1Data] = useState<Step1Data | null>(null)

  // Step 2 fields
  const [birthday, setBirthday] = useState<Date | null>(null)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [showStatePicker, setShowStatePicker] = useState(false)
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null)
  const [showGradePicker, setShowGradePicker] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({ resolver: zodResolver(step1Schema) })

  function handleStep1Submit(data: Step1Data) {
    setStep1Data(data)
    setCurrentStep(2)
  }

  function handleBack() {
    setCurrentStep(1)
  }

  async function handleFinalSubmit() {
    if (!step1Data) return

    setIsSubmitting(true)
    try {
      await registerUser({
        name: step1Data.name.trim(),
        email: step1Data.email.trim().toLowerCase(),
        password: step1Data.password,
        birthday: birthday?.toISOString(),
        state: selectedState || undefined,
        grade: selectedGrade || undefined,
      })

      const { loginUser } = await import('../../services/auth-service')
      const loginRes = await loginUser(step1Data.email.trim().toLowerCase(), step1Data.password)
      setAuthToken(loginRes.access_token)

      navigation.reset({ index: 0, routes: [{ name: 'TabsStack' as never }] })
    } catch (err: any) {
      console.log(err)
      Alert.alert('Erro ao cadastrar', err?.response?.data?.message || 'Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  function formatDate(date: Date): string {
    return date.toLocaleDateString('pt-BR')
  }

  function renderStepIndicator() {
    return (
      <View className="flex-row justify-center mb-5">
        <View className="flex-row items-center">
          <View className={`w-8 h-8 rounded-full items-center justify-center ${currentStep >= 1 ? 'bg-green-500' : 'bg-gray-300'}`}>
            {currentStep > 1 ? (
              <Ionicons name="checkmark" size={16} color="#FFFFFF" />
            ) : (
              <Text className="text-white font-bold text-sm">1</Text>
            )}
          </View>
          <View className={`w-10 h-1 ${currentStep >= 2 ? 'bg-green-500' : 'bg-gray-300'}`} />
          <View className={`w-8 h-8 rounded-full items-center justify-center ${currentStep >= 2 ? 'bg-green-500' : 'bg-gray-300'}`}>
            <Text className="text-white font-bold text-sm">2</Text>
          </View>
        </View>
      </View>
    )
  }

  function renderStep1() {
    return (
      <>
        <Text className="text-center text-gray-500 text-sm mb-4">
          Informacoes basicas
        </Text>

        {/* Campo Nome */}
        <View className="mb-3">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Nome completo
          </Text>
          <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
            <Ionicons name="person-outline" size={18} color="#6B7280" />
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  className="flex-1 p-3 text-base text-gray-800"
                  placeholder="Seu nome"
                  placeholderTextColor="#9CA3AF"
                  value={value}
                  onChangeText={onChange}
                  autoCapitalize="words"
                />
              )}
            />
          </View>
          {errors.name && (
            <View className="flex-row items-center mt-1 ml-1">
              <Ionicons name="alert-circle" size={12} color="#EF4444" />
              <Text className="text-red-500 text-xs ml-1">{errors.name.message}</Text>
            </View>
          )}
        </View>

        {/* Campo Email */}
        <View className="mb-3">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Email
          </Text>
          <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
            <Ionicons name="mail-outline" size={18} color="#6B7280" />
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  className="flex-1 p-3 text-base text-gray-800"
                  placeholder="seu@email.com"
                  placeholderTextColor="#9CA3AF"
                  value={value}
                  onChangeText={onChange}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              )}
            />
          </View>
          {errors.email && (
            <View className="flex-row items-center mt-1 ml-1">
              <Ionicons name="alert-circle" size={12} color="#EF4444" />
              <Text className="text-red-500 text-xs ml-1">{errors.email.message}</Text>
            </View>
          )}
        </View>

        {/* Campo Senha */}
        <View className="mb-3">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Senha
          </Text>
          <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
            <Ionicons name="lock-closed-outline" size={18} color="#6B7280" />
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  className="flex-1 p-3 text-base text-gray-800"
                  placeholder="Minimo 8 caracteres"
                  placeholderTextColor="#9CA3AF"
                  value={value}
                  onChangeText={onChange}
                  secureTextEntry={!showPass}
                  autoCapitalize="none"
                />
              )}
            />
            <TouchableOpacity onPress={() => setShowPass((s) => !s)}>
              <Ionicons
                name={showPass ? 'eye-off-outline' : 'eye-outline'}
                size={18}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>
          {errors.password && (
            <View className="flex-row items-center mt-1 ml-1">
              <Ionicons name="alert-circle" size={12} color="#EF4444" />
              <Text className="text-red-500 text-xs ml-1">{errors.password.message}</Text>
            </View>
          )}
        </View>

        {/* Campo Confirmar Senha */}
        <View className="mb-4">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Confirmar senha
          </Text>
          <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
            <Ionicons name="shield-checkmark-outline" size={18} color="#6B7280" />
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  className="flex-1 p-3 text-base text-gray-800"
                  placeholder="Repita sua senha"
                  placeholderTextColor="#9CA3AF"
                  value={value}
                  onChangeText={onChange}
                  secureTextEntry={!showConfirm}
                  autoCapitalize="none"
                />
              )}
            />
            <TouchableOpacity onPress={() => setShowConfirm((s) => !s)}>
              <Ionicons
                name={showConfirm ? 'eye-off-outline' : 'eye-outline'}
                size={18}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>
          {errors.confirmPassword && (
            <View className="flex-row items-center mt-1 ml-1">
              <Ionicons name="alert-circle" size={12} color="#EF4444" />
              <Text className="text-red-500 text-xs ml-1">{errors.confirmPassword.message}</Text>
            </View>
          )}
        </View>

        {/* Botao Proximo */}
        <TouchableOpacity
          className="bg-green-500 rounded-xl p-4 flex-row items-center justify-center"
          onPress={handleSubmit(handleStep1Submit)}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-base mr-2">Proximo</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </>
    )
  }

  function renderStep2() {
    return (
      <>
        <Text className="text-center text-gray-500 text-sm mb-4">
          Conte-nos mais sobre voce (opcional)
        </Text>

        {/* Campo Data de Nascimento */}
        <View className="mb-3">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Data de nascimento
          </Text>
          <TouchableOpacity
            className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-3"
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar-outline" size={18} color="#6B7280" />
            <Text className={`flex-1 ml-3 text-base ${birthday ? 'text-gray-800' : 'text-gray-400'}`}>
              {birthday ? formatDate(birthday) : 'Selecione sua data de nascimento'}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={birthday || new Date(2005, 0, 1)}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => {
              setShowDatePicker(Platform.OS === 'ios')
              if (selectedDate) {
                setBirthday(selectedDate)
              }
            }}
            maximumDate={new Date()}
            minimumDate={new Date(1950, 0, 1)}
          />
        )}

        {/* Campo Estado */}
        <View className="mb-3">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Estado
          </Text>
          <TouchableOpacity
            className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-3"
            onPress={() => setShowStatePicker(!showStatePicker)}
          >
            <Ionicons name="location-outline" size={18} color="#6B7280" />
            <Text className={`flex-1 ml-3 text-base ${selectedState ? 'text-gray-800' : 'text-gray-400'}`}>
              {selectedState || 'Selecione seu estado'}
            </Text>
            <Ionicons name={showStatePicker ? 'chevron-up' : 'chevron-down'} size={18} color="#6B7280" />
          </TouchableOpacity>
          {showStatePicker && (
            <View className="bg-white border border-gray-200 rounded-xl mt-2 max-h-40">
              <ScrollView nestedScrollEnabled>
                {BRAZILIAN_STATES.map((state) => (
                  <TouchableOpacity
                    key={state}
                    className={`p-3 border-b border-gray-100 ${selectedState === state ? 'bg-green-50' : ''}`}
                    onPress={() => {
                      setSelectedState(state)
                      setShowStatePicker(false)
                    }}
                  >
                    <Text className={`text-base ${selectedState === state ? 'text-green-600 font-medium' : 'text-gray-700'}`}>
                      {state}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Campo Serie */}
        <View className="mb-4">
          <Text className="text-gray-600 font-medium mb-1.5 ml-1 text-sm">
            Serie/Ano escolar
          </Text>
          <TouchableOpacity
            className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-3"
            onPress={() => setShowGradePicker(!showGradePicker)}
          >
            <Ionicons name="school-outline" size={18} color="#6B7280" />
            <Text className={`flex-1 ml-3 text-base ${selectedGrade ? 'text-gray-800' : 'text-gray-400'}`}>
              {selectedGrade ? GRADES.find(g => g.value === selectedGrade)?.label : 'Selecione sua serie'}
            </Text>
            <Ionicons name={showGradePicker ? 'chevron-up' : 'chevron-down'} size={18} color="#6B7280" />
          </TouchableOpacity>
          {showGradePicker && (
            <View className="bg-white border border-gray-200 rounded-xl mt-2 max-h-48">
              <ScrollView nestedScrollEnabled>
                {GRADES.map((grade) => (
                  <TouchableOpacity
                    key={grade.value}
                    className={`p-3 border-b border-gray-100 ${selectedGrade === grade.value ? 'bg-green-50' : ''}`}
                    onPress={() => {
                      setSelectedGrade(grade.value)
                      setShowGradePicker(false)
                    }}
                  >
                    <Text className={`text-base ${selectedGrade === grade.value ? 'text-green-600 font-medium' : 'text-gray-700'}`}>
                      {grade.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Botoes */}
        <View className="flex-row">
          <TouchableOpacity
            className="flex-1 bg-gray-200 rounded-xl p-4 flex-row items-center justify-center mr-2"
            onPress={handleBack}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={20} color="#6B7280" />
            <Text className="text-gray-600 font-bold text-base ml-2">Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`flex-1 bg-green-500 rounded-xl p-4 flex-row items-center justify-center ml-2 ${isSubmitting ? 'opacity-70' : ''}`}
            onPress={handleFinalSubmit}
            disabled={isSubmitting}
            activeOpacity={0.8}
          >
            {isSubmitting ? (
              <Text className="text-white font-bold text-base">Criando...</Text>
            ) : (
              <>
                <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                <Text className="text-white font-bold text-base ml-2">Finalizar</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="bg-green-500 pt-10 pb-14 px-6 rounded-b-[40px]">
            <View className="items-center">
              <View className="bg-white/20 rounded-full p-4 mb-3">
                <Ionicons name="person-add" size={40} color="#FFFFFF" />
              </View>
              <Text className="text-2xl font-bold text-white text-center">
                Criar Conta
              </Text>
              <Text className="text-green-100 text-sm text-center mt-1">
                {currentStep === 1 ? 'Comece sua jornada de aprendizado' : 'Quase la! Mais alguns detalhes'}
              </Text>
            </View>
          </View>

          {/* Card de Cadastro */}
          <View className="px-6 -mt-6">
            <View className="bg-white rounded-3xl p-5 shadow-lg border border-gray-100">
              {renderStepIndicator()}
              {currentStep === 1 ? renderStep1() : renderStep2()}
            </View>
          </View>

          {/* Termos */}
          <View className="px-8 mt-4">
            <Text className="text-gray-400 text-xs text-center leading-5">
              Ao criar uma conta, voce concorda com nossos{' '}
              <Text className="text-green-600">Termos de Uso</Text> e{' '}
              <Text className="text-green-600">Politica de Privacidade</Text>
            </Text>
          </View>

          {/* Link para login */}
          <View className="items-center mt-5 mb-6">
            <Text className="text-gray-500 text-base">
              Ja tem uma conta?{' '}
              <Text
                className="text-green-600 font-bold"
                onPress={() => navigation.navigate('SignIn' as never)}
              >
                Entrar
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
