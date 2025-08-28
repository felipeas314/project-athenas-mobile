import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useSubcategories } from '../../hooks/useSubcategories'
import { SubCategory } from '../../types/sub-category'

type RouteParams = {
  categoryId: number
}

export default function QuestionSubCategoryScreen() {
  const route = useRoute()
  const navigation = useNavigation<any>()
  const { categoryId } = route.params as RouteParams

  const { data: subcategories, isLoading } = useSubcategories(categoryId)

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <ActivityIndicator size="large" color="#1D4ED8" />
      </View>
    )
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingTop: 32,
        paddingBottom: 24,
      }}
    >
      <Text className="text-2xl font-bold text-primary mb-6">
        🧩 Escolha uma Subcategoria
      </Text>

      <View className="flex-row flex-wrap justify-between">
        {subcategories?.map((item: SubCategory) => (
          <TouchableOpacity
            key={item.id}
            className="w-[48%] aspect-square bg-white rounded-2xl items-center justify-center mb-4 shadow-sm"
            onPress={() =>
              navigation.navigate('QuestionsScreen' as never, {
                subcategoryId: item.id,
              } as never)
            }
          >
            <Text className="text-center text-base font-semibold text-text">
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  )
}
