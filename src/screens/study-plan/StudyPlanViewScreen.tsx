import React, { useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getActiveStudyPlan,
  getStudyProgress,
  toggleTaskCompletion,
  resetWeeklyTasks,
  deleteStudyPlan,
  StudyPlan,
  StudyProgress,
  StudyTask,
} from '../../services/study-plan-service'

const DAY_NAMES = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab']

const SUBJECT_COLORS: Record<string, string> = {
  Matematica: '#3B82F6',
  Portugues: '#EF4444',
  Fisica: '#F59E0B',
  Quimica: '#8B5CF6',
  Biologia: '#22C55E',
  Historia: '#06B6D4',
  Geografia: '#10B981',
  Filosofia: '#EC4899',
  Sociologia: '#6366F1',
  Ingles: '#14B8A6',
  Redacao: '#F97316',
  Literatura: '#A855F7',
}

const SUBJECT_ICONS: Record<string, string> = {
  Matematica: 'calculator',
  Portugues: 'book',
  Fisica: 'planet',
  Quimica: 'flask',
  Biologia: 'leaf',
  Historia: 'time',
  Geografia: 'globe',
  Filosofia: 'bulb',
  Sociologia: 'people',
  Ingles: 'language',
  Redacao: 'create',
  Literatura: 'library',
}

export function StudyPlanViewScreen() {
  const navigation = useNavigation<any>()
  const queryClient = useQueryClient()
  const [selectedDay, setSelectedDay] = useState(new Date().getDay())

  const {
    data: plan,
    isLoading: planLoading,
    refetch: refetchPlan,
  } = useQuery({
    queryKey: ['studyPlan'],
    queryFn: getActiveStudyPlan,
  })

  const {
    data: progress,
    isLoading: progressLoading,
    refetch: refetchProgress,
  } = useQuery({
    queryKey: ['studyProgress'],
    queryFn: getStudyProgress,
  })

  const toggleMutation = useMutation({
    mutationFn: toggleTaskCompletion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studyPlan'] })
      queryClient.invalidateQueries({ queryKey: ['studyProgress'] })
    },
    onError: () => {
      Alert.alert('Erro', 'Nao foi possivel atualizar a tarefa')
    },
  })

  const resetMutation = useMutation({
    mutationFn: resetWeeklyTasks,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studyPlan'] })
      queryClient.invalidateQueries({ queryKey: ['studyProgress'] })
      Alert.alert('Sucesso', 'Tarefas da semana reiniciadas!')
    },
    onError: () => {
      Alert.alert('Erro', 'Nao foi possivel reiniciar as tarefas')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteStudyPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studyPlan'] })
      navigation.goBack()
    },
    onError: () => {
      Alert.alert('Erro', 'Nao foi possivel excluir o plano')
    },
  })

  useFocusEffect(
    React.useCallback(() => {
      refetchPlan()
      refetchProgress()
    }, [])
  )

  function handleToggleTask(taskId: number) {
    toggleMutation.mutate(taskId)
  }

  function handleReset() {
    Alert.alert(
      'Reiniciar Semana',
      'Isso vai desmarcar todas as tarefas completadas. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Reiniciar',
          style: 'destructive',
          onPress: () => resetMutation.mutate(),
        },
      ]
    )
  }

  function handleDelete() {
    Alert.alert(
      'Excluir Plano',
      'Tem certeza que deseja excluir seu plano de estudos? Esta acao nao pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => deleteMutation.mutate(),
        },
      ]
    )
  }

  function getTasksForDay(dayOfWeek: number): StudyTask[] {
    if (!plan?.tasks) return []
    return plan.tasks
      .filter((task) => task.dayOfWeek === dayOfWeek)
      .sort((a, b) => a.order - b.order)
  }

  function formatDuration(minutes: number): string {
    if (minutes < 60) return `${minutes}min`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h${mins}min` : `${hours}h`
  }

  if (planLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 items-center justify-center">
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text className="text-gray-600 mt-4">Carregando plano...</Text>
      </SafeAreaView>
    )
  }

  if (!plan) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
        <View className="flex-1 items-center justify-center px-6">
          <View className="bg-purple-100 rounded-full p-6 mb-4">
            <Ionicons name="calendar-outline" size={48} color="#8B5CF6" />
          </View>
          <Text className="text-gray-800 text-xl font-bold text-center mb-2">
            Nenhum plano ativo
          </Text>
          <Text className="text-gray-500 text-center mb-6">
            Crie um plano de estudos personalizado para organizar sua rotina
          </Text>
          <TouchableOpacity
            className="bg-purple-500 rounded-xl px-8 py-4 flex-row items-center"
            onPress={() => navigation.navigate('StudyPlanSetup')}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle" size={24} color="#FFFFFF" />
            <Text className="text-white font-bold text-base ml-2">
              Criar Plano de Estudos
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  const tasksForSelectedDay = getTasksForDay(selectedDay)
  const completedToday = tasksForSelectedDay.filter((t) => t.isCompleted).length
  const totalToday = tasksForSelectedDay.length

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      {/* Header */}
      <View className="bg-purple-500 pt-4 pb-8 px-6">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center flex-1">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="bg-white/20 rounded-full p-2 mr-4"
            >
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className="text-white text-xl font-bold">Plano de Estudos</Text>
              <Text className="text-purple-100 text-sm">
                {plan.goal === 'enem'
                  ? 'ENEM'
                  : plan.goal === 'vestibular'
                  ? 'Vestibular'
                  : plan.goal === 'concurso'
                  ? 'Concurso'
                  : 'Reforco'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() =>
              Alert.alert('Opcoes', 'Escolha uma acao', [
                { text: 'Reiniciar Semana', onPress: handleReset },
                { text: 'Excluir Plano', onPress: handleDelete, style: 'destructive' },
                { text: 'Cancelar', style: 'cancel' },
              ])
            }
            className="bg-white/20 rounded-full p-2"
          >
            <Ionicons name="ellipsis-vertical" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Progress bar */}
        {progress && (
          <View className="bg-white/10 rounded-2xl p-4">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-white font-medium">Progresso semanal</Text>
              <Text className="text-white font-bold">{progress.percentage}%</Text>
            </View>
            <View className="bg-white/20 rounded-full h-3 overflow-hidden">
              <View
                className="bg-white h-full rounded-full"
                style={{ width: `${progress.percentage}%` }}
              />
            </View>
            <View className="flex-row justify-between mt-2">
              <Text className="text-purple-200 text-xs">
                {progress.completedTasks}/{progress.totalTasks} tarefas
              </Text>
              <Text className="text-purple-200 text-xs">
                {formatDuration(progress.completedMinutes)} de {formatDuration(progress.totalMinutes)}
              </Text>
            </View>
          </View>
        )}
      </View>

      <ScrollView
        className="flex-1 -mt-4"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={planLoading || progressLoading}
            onRefresh={() => {
              refetchPlan()
              refetchProgress()
            }}
          />
        }
      >
        {/* Day selector */}
        <View className="px-4 mb-4">
          <View className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100">
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row">
                {DAY_NAMES.map((day, index) => {
                  const dayTasks = getTasksForDay(index)
                  const completedCount = dayTasks.filter((t) => t.isCompleted).length
                  const isToday = index === new Date().getDay()
                  const isSelected = index === selectedDay

                  return (
                    <TouchableOpacity
                      key={index}
                      className={`items-center px-4 py-3 mx-1 rounded-xl ${
                        isSelected
                          ? 'bg-purple-500'
                          : isToday
                          ? 'bg-purple-100'
                          : 'bg-gray-50'
                      }`}
                      onPress={() => setSelectedDay(index)}
                      activeOpacity={0.7}
                    >
                      <Text
                        className={`font-medium text-xs ${
                          isSelected
                            ? 'text-white'
                            : isToday
                            ? 'text-purple-600'
                            : 'text-gray-500'
                        }`}
                      >
                        {day}
                      </Text>
                      <Text
                        className={`font-bold text-lg ${
                          isSelected
                            ? 'text-white'
                            : isToday
                            ? 'text-purple-600'
                            : 'text-gray-800'
                        }`}
                      >
                        {dayTasks.length}
                      </Text>
                      {dayTasks.length > 0 && (
                        <View className="flex-row mt-1">
                          {dayTasks.length === completedCount ? (
                            <View className="w-2 h-2 rounded-full bg-green-400" />
                          ) : completedCount > 0 ? (
                            <View className="w-2 h-2 rounded-full bg-yellow-400" />
                          ) : (
                            <View
                              className={`w-2 h-2 rounded-full ${
                                isSelected ? 'bg-white/50' : 'bg-gray-300'
                              }`}
                            />
                          )}
                        </View>
                      )}
                    </TouchableOpacity>
                  )
                })}
              </View>
            </ScrollView>
          </View>
        </View>

        {/* Day header */}
        <View className="px-5 mb-4">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-gray-800 font-bold text-lg">
                {DAY_NAMES[selectedDay]}
                {selectedDay === new Date().getDay() && ' (Hoje)'}
              </Text>
              <Text className="text-gray-500 text-sm">
                {totalToday > 0
                  ? `${completedToday}/${totalToday} tarefas concluidas`
                  : 'Dia de descanso'}
              </Text>
            </View>
            {totalToday > 0 && completedToday === totalToday && (
              <View className="bg-green-100 rounded-full px-3 py-1 flex-row items-center">
                <Ionicons name="checkmark-circle" size={16} color="#22C55E" />
                <Text className="text-green-600 font-medium text-sm ml-1">Completo!</Text>
              </View>
            )}
          </View>
        </View>

        {/* Tasks list */}
        <View className="px-5 pb-6">
          {tasksForSelectedDay.length === 0 ? (
            <View className="bg-white rounded-2xl p-8 items-center border border-gray-100">
              <View className="bg-gray-100 rounded-full p-4 mb-3">
                <Ionicons name="bed" size={32} color="#9CA3AF" />
              </View>
              <Text className="text-gray-600 font-medium text-center">
                Nenhuma tarefa para este dia
              </Text>
              <Text className="text-gray-400 text-sm text-center mt-1">
                Aproveite para descansar!
              </Text>
            </View>
          ) : (
            tasksForSelectedDay.map((task, index) => {
              const color = SUBJECT_COLORS[task.subject] || '#6B7280'
              const icon = SUBJECT_ICONS[task.subject] || 'book'

              return (
                <TouchableOpacity
                  key={task.id}
                  className={`bg-white rounded-2xl p-4 mb-3 border ${
                    task.isCompleted ? 'border-green-200 bg-green-50' : 'border-gray-100'
                  }`}
                  onPress={() => handleToggleTask(task.id)}
                  activeOpacity={0.7}
                  disabled={toggleMutation.isPending}
                >
                  <View className="flex-row items-center">
                    {/* Checkbox */}
                    <View
                      className={`w-6 h-6 rounded-full items-center justify-center mr-3 ${
                        task.isCompleted ? 'bg-green-500' : 'border-2 border-gray-300'
                      }`}
                    >
                      {task.isCompleted && (
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      )}
                    </View>

                    {/* Subject icon */}
                    <View
                      className="w-10 h-10 rounded-full items-center justify-center mr-3"
                      style={{ backgroundColor: `${color}20` }}
                    >
                      <Ionicons name={icon as any} size={20} color={color} />
                    </View>

                    {/* Content */}
                    <View className="flex-1">
                      <Text
                        className={`font-bold text-base ${
                          task.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'
                        }`}
                      >
                        {task.subject}
                      </Text>
                      <Text
                        className={`text-sm ${
                          task.isCompleted ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        {task.topic}
                      </Text>
                    </View>

                    {/* Duration */}
                    <View className="items-end">
                      <View
                        className="rounded-full px-3 py-1"
                        style={{ backgroundColor: `${color}20` }}
                      >
                        <Text style={{ color }} className="font-medium text-xs">
                          {formatDuration(task.duration)}
                        </Text>
                      </View>
                      {task.isCompleted && task.completedAt && (
                        <Text className="text-gray-400 text-xs mt-1">
                          {new Date(task.completedAt).toLocaleTimeString('pt-BR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </Text>
                      )}
                    </View>
                  </View>
                </TouchableOpacity>
              )
            })
          )}
        </View>

        {/* Stats card */}
        <View className="px-5 pb-6">
          <View className="bg-white rounded-2xl p-5 border border-gray-100">
            <Text className="text-gray-800 font-bold text-base mb-4">
              Sobre seu plano
            </Text>
            <View className="flex-row flex-wrap">
              <View className="w-1/2 mb-3">
                <View className="flex-row items-center">
                  <View className="bg-purple-100 rounded-full p-2 mr-2">
                    <Ionicons name="time" size={16} color="#8B5CF6" />
                  </View>
                  <View>
                    <Text className="text-gray-500 text-xs">Horas/dia</Text>
                    <Text className="text-gray-800 font-bold">{plan.hoursPerDay}h</Text>
                  </View>
                </View>
              </View>
              <View className="w-1/2 mb-3">
                <View className="flex-row items-center">
                  <View className="bg-blue-100 rounded-full p-2 mr-2">
                    <Ionicons name="calendar" size={16} color="#3B82F6" />
                  </View>
                  <View>
                    <Text className="text-gray-500 text-xs">Dias/semana</Text>
                    <Text className="text-gray-800 font-bold">{plan.daysPerWeek} dias</Text>
                  </View>
                </View>
              </View>
              <View className="w-1/2">
                <View className="flex-row items-center">
                  <View className="bg-green-100 rounded-full p-2 mr-2">
                    <Ionicons name="book" size={16} color="#22C55E" />
                  </View>
                  <View>
                    <Text className="text-gray-500 text-xs">Materias</Text>
                    <Text className="text-gray-800 font-bold">{plan.subjects.length}</Text>
                  </View>
                </View>
              </View>
              <View className="w-1/2">
                <View className="flex-row items-center">
                  <View className="bg-amber-100 rounded-full p-2 mr-2">
                    <Ionicons name="sparkles" size={16} color="#F59E0B" />
                  </View>
                  <View>
                    <Text className="text-gray-500 text-xs">Horas/semana</Text>
                    <Text className="text-gray-800 font-bold">
                      {plan.hoursPerDay * plan.daysPerWeek}h
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Motivational card */}
        <View className="px-5 pb-8">
          <View className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-purple-500 rounded-2xl p-5">
            <View className="flex-row items-start">
              <View className="bg-white/20 rounded-full p-2 mr-3">
                <Ionicons name="rocket" size={20} color="#FFFFFF" />
              </View>
              <View className="flex-1">
                <Text className="text-white font-bold text-base mb-1">
                  Continue assim!
                </Text>
                <Text className="text-purple-100 text-sm">
                  A consistencia e a chave do sucesso. Mantenha sua rotina de estudos!
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
