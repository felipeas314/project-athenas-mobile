// src/screens/essay/EssayTipScreen.tsx
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { Ionicons } from '@expo/vector-icons'

export function EssayTipScreen() {
  const navigation = useNavigation()

  function goToCamera() {
    navigation.navigate('EssayPhoto' as never)
  }

  const tips = [
    { icon: 'document-text-outline', text: 'Enquadre toda a folha da redação' },
    { icon: 'bulb-outline', text: 'Use boa iluminação (evite sombras)' },
    { icon: 'camera-outline', text: 'Não trema a câmera ao tirar a foto' },
    { icon: 'create-outline', text: 'Certifique-se de que a letra está legível' },
  ]

  return (
    <ScrollView
      className="flex-1 bg-white px-6 py-8"
      contentContainerStyle={{ justifyContent: 'center', flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Título */}
      <Text className="text-3xl font-extrabold text-primary mb-8 text-center">
        Antes de começar
      </Text>

      {/* Lista de dicas */}
      <View className="space-y-5">
        {tips.map((tip, idx) => (
          <View key={idx} className="flex-row items-center bg-gray-50 p-4 my-2 rounded-xl border border-gray-200 shadow-sm">
            <Ionicons name={tip.icon as any} size={26} color="#1E40AF" />
            <Text className="ml-4 text-base text-gray-800 flex-1">{tip.text}</Text>
          </View>
        ))}
      </View>

      {/* Botão */}
      <TouchableOpacity
        className="bg-primary rounded-xl py-4 mt-10 items-center shadow-sm"
        onPress={goToCamera}
      >
        <Text className="text-white font-semibold text-lg">📷 Tirar foto da redação</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}
