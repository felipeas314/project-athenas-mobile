import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons'
import Slider from '@react-native-community/slider'
import { createStudyPlan } from '../../services/study-plan-service'

const SUBJECTS = [
  { value: 'Matematica', icon: 'calculator', color: '#3B82F6' },
  { value: 'Portugues', icon: 'book', color: '#EF4444' },
  { value: 'Fisica', icon: 'planet', color: '#F59E0B' },
  { value: 'Quimica', icon: 'flask', color: '#8B5CF6' },
  { value: 'Biologia', icon: 'leaf', color: '#22C55E' },
  { value: 'Historia', icon: 'time', color: '#06B6D4' },
  { value: 'Geografia', icon: 'globe', color: '#10B981' },
  { value: 'Filosofia', icon: 'bulb', color: '#EC4899' },
  { value: 'Sociologia', icon: 'people', color: '#6366F1' },
  { value: 'Ingles', icon: 'language', color: '#14B8A6' },
  { value: 'Redacao', icon: 'create', color: '#F97316' },
  { value: 'Literatura', icon: 'library', color: '#A855F7' },
]

export function StudyPlanSetupScreen() {
  const navigation = useNavigation<any>()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  // Form data
  const [hoursPerDay, setHoursPerDay] = useState(2)
  const [daysPerWeek, setDaysPerWeek] = useState(5)
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])
  const [weakSubjects, setWeakSubjects] = useState<string[]>([])

  const totalSteps = 3

  function toggleSubject(subject: string) {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter((s) => s !== subject))
      setWeakSubjects(weakSubjects.filter((s) => s !== subject))
    } else {
      setSelectedSubjects([...selectedSubjects, subject])
    }
  }

  function toggleWeakSubject(subject: string) {
    if (weakSubjects.includes(subject)) {
      setWeakSubjects(weakSubjects.filter((s) => s !== subject))
    } else {
      setWeakSubjects([...weakSubjects, subject])
    }
  }

  function canProceed(): boolean {
    switch (currentStep) {
      case 1:
        return true
      case 2:
        return selectedSubjects.length >= 2
      case 3:
        return true
      default:
        return false
    }
  }

  function handleNext() {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      handleCreatePlan()
    }
  }

  function handleBack() {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      navigation.goBack()
    }
  }

  async function handleCreatePlan() {
    if (selectedSubjects.length < 2) {
      Alert.alert('Erro', 'Selecione pelo menos 2 materias')
      return
    }

    setIsLoading(true)
    try {
      await createStudyPlan({
        goal: 'enem',
        hoursPerDay,
        daysPerWeek,
        subjects: selectedSubjects,
        weakSubjects: weakSubjects.length > 0 ? weakSubjects : undefined,
      })

      navigation.replace('StudyPlanView')
    } catch (err: any) {
      console.log('Error creating study plan:', err)
      Alert.alert(
        'Erro',
        err?.response?.data?.message || 'Nao foi possivel criar o plano de estudos'
      )
    } finally {
      setIsLoading(false)
    }
  }

  function renderStepIndicator() {
    return (
      <View className="flex-row justify-center mb-6">
        {[1, 2, 3].map((step) => (
          <View key={step} className="flex-row items-center">
            <View
              className={`w-8 h-8 rounded-full items-center justify-center ${
                currentStep >= step ? 'bg-purple-500' : 'bg-gray-300'
              }`}
            >
              {currentStep > step ? (
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              ) : (
                <Text className="text-white font-bold text-sm">{step}</Text>
              )}
            </View>
            {step < 3 && (
              <View
                className={`w-8 h-1 ${
                  currentStep > step ? 'bg-purple-500' : 'bg-gray-300'
                }`}
              />
            )}
          </View>
        ))}
      </View>
    )
  }

  function renderStep1() {
    return (
      <View>
        <Text className="text-gray-800 text-xl font-bold mb-2">
          Quanto tempo voce pode estudar?
        </Text>
        <Text className="text-gray-500 text-sm mb-8">
          Defina sua disponibilidade semanal
        </Text>

        {/* Horas por dia */}
        <View className="bg-white rounded-2xl p-5 border border-gray-100 mb-4">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <View className="bg-purple-100 rounded-full p-2 mr-3">
                <Ionicons name="time" size={20} color="#8B5CF6" />
              </View>
              <Text className="text-gray-800 font-bold text-base">
                Horas por dia
              </Text>
            </View>
            <View className="bg-purple-500 rounded-full px-4 py-2">
              <Text className="text-white font-bold text-lg">{hoursPerDay}h</Text>
            </View>
          </View>
          <Slider
            minimumValue={0.5}
            maximumValue={8}
            step={0.5}
            value={hoursPerDay}
            onValueChange={setHoursPerDay}
            minimumTrackTintColor="#8B5CF6"
            maximumTrackTintColor="#E5E7EB"
            thumbTintColor="#8B5CF6"
          />
          <View className="flex-row justify-between mt-2">
            <Text className="text-gray-400 text-xs">30 min</Text>
            <Text className="text-gray-400 text-xs">8 horas</Text>
          </View>
        </View>

        {/* Dias por semana */}
        <View className="bg-white rounded-2xl p-5 border border-gray-100">
          <View className="flex-row items-center mb-4">
            <View className="bg-blue-100 rounded-full p-2 mr-3">
              <Ionicons name="calendar" size={20} color="#3B82F6" />
            </View>
            <Text className="text-gray-800 font-bold text-base">
              Dias por semana
            </Text>
          </View>
          <View className="flex-row justify-between">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <TouchableOpacity
                key={day}
                className={`w-10 h-10 rounded-full items-center justify-center ${
                  daysPerWeek === day ? 'bg-blue-500' : 'bg-gray-100'
                }`}
                onPress={() => setDaysPerWeek(day)}
              >
                <Text
                  className={`font-bold ${
                    daysPerWeek === day ? 'text-white' : 'text-gray-600'
                  }`}
                >
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Resumo */}
        <View className="bg-purple-50 rounded-2xl p-4 mt-4 border border-purple-100">
          <View className="flex-row items-center">
            <Ionicons name="sparkles" size={20} color="#8B5CF6" />
            <Text className="text-purple-700 font-medium ml-2">
              {hoursPerDay * daysPerWeek} horas de estudo por semana
            </Text>
          </View>
        </View>
      </View>
    )
  }

  function renderStep2() {
    return (
      <View>
        <Text className="text-gray-800 text-xl font-bold mb-2">
          Quais materias voce quer estudar?
        </Text>
        <Text className="text-gray-500 text-sm mb-6">
          Selecione pelo menos 2 materias
        </Text>

        <View className="flex-row flex-wrap">
          {SUBJECTS.map((subject) => (
            <TouchableOpacity
              key={subject.value}
              className={`w-[31%] m-[1%] p-3 rounded-xl border-2 items-center ${
                selectedSubjects.includes(subject.value)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 bg-white'
              }`}
              onPress={() => toggleSubject(subject.value)}
              activeOpacity={0.7}
            >
              <View
                className="w-10 h-10 rounded-full items-center justify-center mb-2"
                style={{ backgroundColor: `${subject.color}20` }}
              >
                <Ionicons name={subject.icon as any} size={20} color={subject.color} />
              </View>
              <Text
                className={`font-medium text-xs text-center ${
                  selectedSubjects.includes(subject.value)
                    ? 'text-purple-600'
                    : 'text-gray-700'
                }`}
                numberOfLines={1}
              >
                {subject.value}
              </Text>
              {selectedSubjects.includes(subject.value) && (
                <View className="absolute top-1 right-1 bg-purple-500 rounded-full w-5 h-5 items-center justify-center">
                  <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-gray-500 text-xs text-center mt-4">
          {selectedSubjects.length} materia(s) selecionada(s)
        </Text>
      </View>
    )
  }

  function renderStep3() {
    return (
      <View>
        <Text className="text-gray-800 text-xl font-bold mb-2">
          Tem alguma materia mais dificil?
        </Text>
        <Text className="text-gray-500 text-sm mb-6">
          Vamos dedicar mais tempo a essas materias (opcional)
        </Text>

        {selectedSubjects.length > 0 ? (
          <View className="flex-row flex-wrap">
            {selectedSubjects.map((subject) => {
              const subjectData = SUBJECTS.find((s) => s.value === subject)
              return (
                <TouchableOpacity
                  key={subject}
                  className={`w-[48%] m-[1%] p-4 rounded-xl border-2 flex-row items-center ${
                    weakSubjects.includes(subject)
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 bg-white'
                  }`}
                  onPress={() => toggleWeakSubject(subject)}
                  activeOpacity={0.7}
                >
                  <View
                    className="w-10 h-10 rounded-full items-center justify-center mr-3"
                    style={{ backgroundColor: `${subjectData?.color || '#6B7280'}20` }}
                  >
                    <Ionicons
                      name={(subjectData?.icon as any) || 'book'}
                      size={20}
                      color={subjectData?.color || '#6B7280'}
                    />
                  </View>
                  <Text
                    className={`font-medium flex-1 ${
                      weakSubjects.includes(subject)
                        ? 'text-orange-600'
                        : 'text-gray-700'
                    }`}
                    numberOfLines={1}
                  >
                    {subject}
                  </Text>
                  {weakSubjects.includes(subject) && (
                    <Ionicons name="alert-circle" size={20} color="#F97316" />
                  )}
                </TouchableOpacity>
              )
            })}
          </View>
        ) : (
          <View className="bg-gray-100 rounded-xl p-4 items-center">
            <Text className="text-gray-500">Selecione materias no passo anterior</Text>
          </View>
        )}

        {/* Resumo final */}
        <View className="bg-purple-50 rounded-2xl p-4 mt-6 border border-purple-100">
          <Text className="text-purple-800 font-bold text-base mb-3">
            Resumo do seu plano
          </Text>
          <View className="space-y-2">
            <View className="flex-row items-center">
              <Ionicons name="flag" size={16} color="#8B5CF6" />
              <Text className="text-purple-700 ml-2">
                Objetivo: Ensino Medio / ENEM
              </Text>
            </View>
            <View className="flex-row items-center mt-1">
              <Ionicons name="time" size={16} color="#8B5CF6" />
              <Text className="text-purple-700 ml-2">
                {hoursPerDay}h por dia, {daysPerWeek} dias por semana
              </Text>
            </View>
            <View className="flex-row items-center mt-1">
              <Ionicons name="book" size={16} color="#8B5CF6" />
              <Text className="text-purple-700 ml-2">
                {selectedSubjects.length} materias selecionadas
              </Text>
            </View>
          </View>
        </View>
      </View>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      {/* Header */}
      <View className="bg-purple-500 pt-4 pb-8 px-6">
        <View className="flex-row items-center mb-4">
          <TouchableOpacity
            onPress={handleBack}
            className="bg-white/20 rounded-full p-2 mr-4"
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View className="flex-1">
            <Text className="text-white text-xl font-bold">Criar Plano de Estudos</Text>
            <Text className="text-purple-100 text-sm">
              Passo {currentStep} de {totalSteps}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5 -mt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          {renderStepIndicator()}

          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </View>
      </ScrollView>

      {/* Bottom buttons */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4">
        <View className="flex-row">
          {currentStep > 1 && (
            <TouchableOpacity
              className="flex-1 bg-gray-200 rounded-xl p-4 flex-row items-center justify-center mr-2"
              onPress={handleBack}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={20} color="#6B7280" />
              <Text className="text-gray-600 font-bold text-base ml-2">Voltar</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            className={`flex-1 rounded-xl p-4 flex-row items-center justify-center ${
              canProceed() ? 'bg-purple-500' : 'bg-gray-300'
            }`}
            onPress={handleNext}
            disabled={!canProceed() || isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <>
                <ActivityIndicator size="small" color="#FFFFFF" />
                <Text className="text-white font-bold text-base ml-2">
                  Criando plano...
                </Text>
              </>
            ) : currentStep === totalSteps ? (
              <>
                <Ionicons name="sparkles" size={20} color="#FFFFFF" />
                <Text className="text-white font-bold text-base ml-2">
                  Criar Plano
                </Text>
              </>
            ) : (
              <>
                <Text className="text-white font-bold text-base mr-2">Proximo</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}
