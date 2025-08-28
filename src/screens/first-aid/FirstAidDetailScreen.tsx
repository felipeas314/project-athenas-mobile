// src/screens/first-aid/FirstAidDetailScreen.tsx
import React from 'react'
import { View, Text, ScrollView } from 'react-native'
import { useRoute } from '@react-navigation/native'

type RouteParams = {
  title: string
  steps: string[]
}

export function FirstAidDetailScreen() {
  const { title, steps } = useRoute().params as RouteParams

  return (
    <ScrollView className="flex-1 bg-background p-6">
      <Text className="text-2xl font-bold text-primary mb-6">{title}</Text>

      {steps.map((step, idx) => (
        <View key={idx} className="bg-white rounded-xl p-4 mb-4 shadow-sm">
          <Text className="text-lg font-semibold text-primary mb-1">
            Passo {idx + 1}
          </Text>
          <Text className="text-base text-text">{step}</Text>
        </View>
      ))}
    </ScrollView>
  )
}
