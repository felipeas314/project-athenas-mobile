// src/screens/first-aid/FirstAidTopicsScreen.tsx
import React from 'react'
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'

const TOPICS = [
  { key: 'engasgo', icon: 'restaurant-outline', title: 'Engasgo', steps: [
    'Verifique se a pessoa consegue tossir ou falar.',
    'Se não, aplique 5 golpes nas costas.',
    'Caso não funcione, faça a manobra de Heimlich.'
  ]},
  { key: 'queimaduras', icon: 'flame-outline', title: 'Queimaduras', steps: [
    'Lave a área com água corrente fria por 10 minutos.',
    'Não use gelo nem produtos caseiros.',
    'Cubra com pano limpo e procure atendimento.'
  ]},
  { key: 'desmaio', icon: 'body-outline', title: 'Desmaio', steps: [
    'Deite a pessoa de costas.',
    'Eleve as pernas cerca de 30cm.',
    'Afrouxe roupas apertadas e ventile o ambiente.'
  ]},
]

export function FirstAidTopicsScreen() {
  const navigation = useNavigation()

  return (
    <ScrollView className="flex-1 bg-background p-4">
      <Text className="text-2xl font-bold text-primary mb-6">
        🩺 Primeiros Socorros
      </Text>

      <View className="flex-row flex-wrap justify-between">
        {TOPICS.map(topic => (
          <TouchableOpacity
            key={topic.key}
            className="w-[48%] aspect-square bg-white rounded-2xl items-center justify-center m-1 shadow-sm"
            onPress={() => navigation.navigate('FirstAidDetail' as never, { title: topic.title, steps: topic.steps } as never)}
          >
            <Ionicons name={topic.icon as any} size={36} color="#1E40AF" />
            <Text className="mt-3 text-center text-base font-semibold text-text">
              {topic.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  )
}
