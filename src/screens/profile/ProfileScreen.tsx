import React, { useState, useEffect, useCallback } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Platform,
  ActivityIndicator,
  RefreshControl,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation, useFocusEffect, CommonActions } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons'
import DateTimePicker from '@react-native-community/datetimepicker'
import { useAuthStore } from '../../store/authStore'
import {
  getCurrentUser,
  updateUser,
  User,
  UpdateUserData,
} from '../../services/user-service'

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

export default function ProfileScreen() {
  const navigation = useNavigation<any>()
  const clearAuth = useAuthStore((s) => s.clearAuth)

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [saving, setSaving] = useState(false)

  // Form states
  const [name, setName] = useState('')
  const [birthday, setBirthday] = useState<Date | null>(null)
  const [selectedState, setSelectedState] = useState<string | null>(null)
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null)

  // Password states
  const [showPasswordSection, setShowPasswordSection] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [showCurrentPass, setShowCurrentPass] = useState(false)
  const [showNewPass, setShowNewPass] = useState(false)
  const [showConfirmPass, setShowConfirmPass] = useState(false)

  // Pickers
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showStatePicker, setShowStatePicker] = useState(false)
  const [showGradePicker, setShowGradePicker] = useState(false)

  // Edit mode
  const [isEditing, setIsEditing] = useState(false)

  async function loadUser() {
    try {
      const userData = await getCurrentUser()
      setUser(userData)
      setName(userData.name || '')
      setBirthday(userData.birthday ? new Date(userData.birthday) : null)
      setSelectedState(userData.state || null)
      setSelectedGrade(userData.grade || null)
    } catch (err) {
      console.log('Error loading user:', err)
      Alert.alert('Erro', 'Nao foi possivel carregar seus dados')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadUser()
    }, [])
  )

  function handleRefresh() {
    setRefreshing(true)
    loadUser()
  }

  function getInitials(name: string): string {
    const parts = name.trim().split(' ')
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return name.substring(0, 2).toUpperCase()
  }

  function formatDate(date: Date): string {
    return date.toLocaleDateString('pt-BR')
  }

  function getGradeLabel(value: string | null): string {
    if (!value) return 'Nao informado'
    const grade = GRADES.find((g) => g.value === value)
    return grade?.label || value
  }

  function handleCancelEdit() {
    if (user) {
      setName(user.name || '')
      setBirthday(user.birthday ? new Date(user.birthday) : null)
      setSelectedState(user.state || null)
      setSelectedGrade(user.grade || null)
    }
    setShowPasswordSection(false)
    setCurrentPassword('')
    setNewPassword('')
    setConfirmNewPassword('')
    setIsEditing(false)
  }

  async function handleSave() {
    if (!name.trim()) {
      Alert.alert('Erro', 'O nome e obrigatorio')
      return
    }

    if (showPasswordSection) {
      if (!currentPassword) {
        Alert.alert('Erro', 'Digite sua senha atual')
        return
      }
      if (!newPassword || newPassword.length < 6) {
        Alert.alert('Erro', 'A nova senha deve ter pelo menos 6 caracteres')
        return
      }
      if (newPassword !== confirmNewPassword) {
        Alert.alert('Erro', 'As senhas nao conferem')
        return
      }
    }

    setSaving(true)
    try {
      const updateData: UpdateUserData = {
        name: name.trim(),
        birthday: birthday?.toISOString(),
        state: selectedState || undefined,
        grade: selectedGrade || undefined,
      }

      if (showPasswordSection && currentPassword && newPassword) {
        updateData.currentPassword = currentPassword
        updateData.newPassword = newPassword
      }

      const updatedUser = await updateUser(updateData)
      setUser(updatedUser)
      setIsEditing(false)
      setShowPasswordSection(false)
      setCurrentPassword('')
      setNewPassword('')
      setConfirmNewPassword('')
      Alert.alert('Sucesso', 'Perfil atualizado com sucesso!')
    } catch (err: any) {
      console.log('Error updating user:', err)
      Alert.alert(
        'Erro',
        err?.response?.data?.message || 'Nao foi possivel atualizar o perfil'
      )
    } finally {
      setSaving(false)
    }
  }

  function handleLogout() {
    Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: () => {
          clearAuth()
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: 'SignIn' }],
            })
          )
        },
      },
    ])
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 items-center justify-center">
        <ActivityIndicator size="large" color="#22C55E" />
        <Text className="text-gray-500 mt-3">Carregando perfil...</Text>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header com avatar */}
        <View className="bg-green-500 pt-4 pb-16 px-6">
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-white text-xl font-bold">Meu Perfil</Text>
            {!isEditing ? (
              <TouchableOpacity
                onPress={() => setIsEditing(true)}
                className="bg-white/20 rounded-full p-2"
              >
                <Ionicons name="pencil" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleCancelEdit}
                className="bg-white/20 rounded-full p-2"
              >
                <Ionicons name="close" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            )}
          </View>

          <View className="items-center">
            <View className="bg-white rounded-full w-24 h-24 items-center justify-center shadow-lg">
              <Text className="text-green-500 text-3xl font-bold">
                {getInitials(name || user?.email || 'US')}
              </Text>
            </View>
            <Text className="text-white text-xl font-bold mt-3">
              {name || 'Seu Nome'}
            </Text>
            <Text className="text-green-100 text-sm mt-1">{user?.email}</Text>
          </View>
        </View>

        {/* Card de informacoes */}
        <View className="px-5 -mt-8">
          <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            {/* Secao: Informacoes Pessoais */}
            <View className="flex-row items-center mb-4">
              <View className="bg-green-100 rounded-full p-2 mr-3">
                <Ionicons name="person" size={18} color="#22C55E" />
              </View>
              <Text className="text-gray-800 font-bold text-base">
                Informacoes Pessoais
              </Text>
            </View>

            {/* Campo Nome */}
            <View className="mb-4">
              <Text className="text-gray-500 text-xs mb-1.5 ml-1">NOME</Text>
              {isEditing ? (
                <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
                  <Ionicons name="person-outline" size={18} color="#6B7280" />
                  <TextInput
                    className="flex-1 p-3 text-base text-gray-800"
                    placeholder="Seu nome completo"
                    placeholderTextColor="#9CA3AF"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>
              ) : (
                <View className="flex-row items-center py-3 px-1">
                  <Ionicons name="person-outline" size={18} color="#6B7280" />
                  <Text className="text-gray-800 text-base ml-3">
                    {name || 'Nao informado'}
                  </Text>
                </View>
              )}
            </View>

            {/* Campo Email (somente leitura) */}
            <View className="mb-4">
              <Text className="text-gray-500 text-xs mb-1.5 ml-1">EMAIL</Text>
              <View className="flex-row items-center py-3 px-1">
                <Ionicons name="mail-outline" size={18} color="#6B7280" />
                <Text className="text-gray-800 text-base ml-3">
                  {user?.email}
                </Text>
              </View>
            </View>

            {/* Campo Data de Nascimento */}
            <View className="mb-4">
              <Text className="text-gray-500 text-xs mb-1.5 ml-1">
                DATA DE NASCIMENTO
              </Text>
              {isEditing ? (
                <>
                  <TouchableOpacity
                    className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-3"
                    onPress={() => setShowDatePicker(true)}
                  >
                    <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                    <Text
                      className={`flex-1 ml-3 text-base ${birthday ? 'text-gray-800' : 'text-gray-400'}`}
                    >
                      {birthday ? formatDate(birthday) : 'Selecione uma data'}
                    </Text>
                    <Ionicons name="chevron-down" size={18} color="#6B7280" />
                  </TouchableOpacity>
                  {showDatePicker && (
                    <DateTimePicker
                      value={birthday || new Date(2005, 0, 1)}
                      mode="date"
                      display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                      onChange={(event, selectedDate) => {
                        setShowDatePicker(Platform.OS === 'ios')
                        if (selectedDate) setBirthday(selectedDate)
                      }}
                      maximumDate={new Date()}
                      minimumDate={new Date(1950, 0, 1)}
                    />
                  )}
                </>
              ) : (
                <View className="flex-row items-center py-3 px-1">
                  <Ionicons name="calendar-outline" size={18} color="#6B7280" />
                  <Text className="text-gray-800 text-base ml-3">
                    {birthday ? formatDate(birthday) : 'Nao informado'}
                  </Text>
                </View>
              )}
            </View>

            {/* Campo Estado */}
            <View className="mb-4">
              <Text className="text-gray-500 text-xs mb-1.5 ml-1">ESTADO</Text>
              {isEditing ? (
                <>
                  <TouchableOpacity
                    className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-3"
                    onPress={() => {
                      setShowStatePicker(!showStatePicker)
                      setShowGradePicker(false)
                    }}
                  >
                    <Ionicons name="location-outline" size={18} color="#6B7280" />
                    <Text
                      className={`flex-1 ml-3 text-base ${selectedState ? 'text-gray-800' : 'text-gray-400'}`}
                    >
                      {selectedState || 'Selecione seu estado'}
                    </Text>
                    <Ionicons
                      name={showStatePicker ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color="#6B7280"
                    />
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
                            <Text
                              className={`text-base ${selectedState === state ? 'text-green-600 font-medium' : 'text-gray-700'}`}
                            >
                              {state}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </>
              ) : (
                <View className="flex-row items-center py-3 px-1">
                  <Ionicons name="location-outline" size={18} color="#6B7280" />
                  <Text className="text-gray-800 text-base ml-3">
                    {selectedState || 'Nao informado'}
                  </Text>
                </View>
              )}
            </View>

            {/* Campo Serie */}
            <View className="mb-2">
              <Text className="text-gray-500 text-xs mb-1.5 ml-1">
                SERIE/ANO ESCOLAR
              </Text>
              {isEditing ? (
                <>
                  <TouchableOpacity
                    className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3 py-3"
                    onPress={() => {
                      setShowGradePicker(!showGradePicker)
                      setShowStatePicker(false)
                    }}
                  >
                    <Ionicons name="school-outline" size={18} color="#6B7280" />
                    <Text
                      className={`flex-1 ml-3 text-base ${selectedGrade ? 'text-gray-800' : 'text-gray-400'}`}
                    >
                      {getGradeLabel(selectedGrade)}
                    </Text>
                    <Ionicons
                      name={showGradePicker ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color="#6B7280"
                    />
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
                            <Text
                              className={`text-base ${selectedGrade === grade.value ? 'text-green-600 font-medium' : 'text-gray-700'}`}
                            >
                              {grade.label}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </View>
                  )}
                </>
              ) : (
                <View className="flex-row items-center py-3 px-1">
                  <Ionicons name="school-outline" size={18} color="#6B7280" />
                  <Text className="text-gray-800 text-base ml-3">
                    {getGradeLabel(selectedGrade)}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Secao de senha (apenas no modo edicao) */}
          {isEditing && (
            <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mt-4">
              <TouchableOpacity
                className="flex-row items-center justify-between"
                onPress={() => setShowPasswordSection(!showPasswordSection)}
              >
                <View className="flex-row items-center">
                  <View className="bg-orange-100 rounded-full p-2 mr-3">
                    <Ionicons name="lock-closed" size={18} color="#F97316" />
                  </View>
                  <Text className="text-gray-800 font-bold text-base">
                    Alterar Senha
                  </Text>
                </View>
                <Ionicons
                  name={showPasswordSection ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color="#6B7280"
                />
              </TouchableOpacity>

              {showPasswordSection && (
                <View className="mt-4">
                  {/* Senha Atual */}
                  <View className="mb-3">
                    <Text className="text-gray-500 text-xs mb-1.5 ml-1">
                      SENHA ATUAL
                    </Text>
                    <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
                      <Ionicons
                        name="lock-closed-outline"
                        size={18}
                        color="#6B7280"
                      />
                      <TextInput
                        className="flex-1 p-3 text-base text-gray-800"
                        placeholder="Digite sua senha atual"
                        placeholderTextColor="#9CA3AF"
                        value={currentPassword}
                        onChangeText={setCurrentPassword}
                        secureTextEntry={!showCurrentPass}
                        autoCapitalize="none"
                      />
                      <TouchableOpacity
                        onPress={() => setShowCurrentPass(!showCurrentPass)}
                      >
                        <Ionicons
                          name={showCurrentPass ? 'eye-off-outline' : 'eye-outline'}
                          size={18}
                          color="#6B7280"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Nova Senha */}
                  <View className="mb-3">
                    <Text className="text-gray-500 text-xs mb-1.5 ml-1">
                      NOVA SENHA
                    </Text>
                    <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
                      <Ionicons name="key-outline" size={18} color="#6B7280" />
                      <TextInput
                        className="flex-1 p-3 text-base text-gray-800"
                        placeholder="Minimo 6 caracteres"
                        placeholderTextColor="#9CA3AF"
                        value={newPassword}
                        onChangeText={setNewPassword}
                        secureTextEntry={!showNewPass}
                        autoCapitalize="none"
                      />
                      <TouchableOpacity
                        onPress={() => setShowNewPass(!showNewPass)}
                      >
                        <Ionicons
                          name={showNewPass ? 'eye-off-outline' : 'eye-outline'}
                          size={18}
                          color="#6B7280"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Confirmar Nova Senha */}
                  <View>
                    <Text className="text-gray-500 text-xs mb-1.5 ml-1">
                      CONFIRMAR NOVA SENHA
                    </Text>
                    <View className="flex-row items-center bg-gray-50 rounded-xl border border-gray-200 px-3">
                      <Ionicons
                        name="shield-checkmark-outline"
                        size={18}
                        color="#6B7280"
                      />
                      <TextInput
                        className="flex-1 p-3 text-base text-gray-800"
                        placeholder="Repita a nova senha"
                        placeholderTextColor="#9CA3AF"
                        value={confirmNewPassword}
                        onChangeText={setConfirmNewPassword}
                        secureTextEntry={!showConfirmPass}
                        autoCapitalize="none"
                      />
                      <TouchableOpacity
                        onPress={() => setShowConfirmPass(!showConfirmPass)}
                      >
                        <Ionicons
                          name={showConfirmPass ? 'eye-off-outline' : 'eye-outline'}
                          size={18}
                          color="#6B7280"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}
            </View>
          )}

          {/* Botoes de acao */}
          {isEditing ? (
            <View className="flex-row mt-4 mb-6">
              <TouchableOpacity
                className="flex-1 bg-gray-200 rounded-xl p-4 flex-row items-center justify-center mr-2"
                onPress={handleCancelEdit}
                activeOpacity={0.8}
              >
                <Ionicons name="close" size={20} color="#6B7280" />
                <Text className="text-gray-600 font-bold text-base ml-2">
                  Cancelar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-1 bg-green-500 rounded-xl p-4 flex-row items-center justify-center ml-2 ${saving ? 'opacity-70' : ''}`}
                onPress={handleSave}
                disabled={saving}
                activeOpacity={0.8}
              >
                {saving ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <>
                    <Ionicons name="checkmark" size={20} color="#FFFFFF" />
                    <Text className="text-white font-bold text-base ml-2">
                      Salvar
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          ) : (
            <View className="mt-4 mb-6">
              {/* Estatisticas rapidas */}
              <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-4">
                <View className="flex-row items-center mb-4">
                  <View className="bg-blue-100 rounded-full p-2 mr-3">
                    <Ionicons name="stats-chart" size={18} color="#3B82F6" />
                  </View>
                  <Text className="text-gray-800 font-bold text-base">
                    Membro desde
                  </Text>
                </View>
                <View className="flex-row items-center px-1">
                  <Ionicons name="calendar" size={18} color="#6B7280" />
                  <Text className="text-gray-700 text-base ml-3">
                    {user?.createdAt
                      ? new Date(user.createdAt).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric',
                        })
                      : 'Data nao disponivel'}
                  </Text>
                </View>
              </View>

              {/* Botao de logout */}
              <TouchableOpacity
                className="bg-red-50 rounded-xl p-4 flex-row items-center justify-center border border-red-100"
                onPress={handleLogout}
                activeOpacity={0.8}
              >
                <Ionicons name="log-out-outline" size={20} color="#EF4444" />
                <Text className="text-red-500 font-bold text-base ml-2">
                  Sair da Conta
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
