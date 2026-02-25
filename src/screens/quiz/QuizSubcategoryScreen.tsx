import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useSubcategories } from "../../hooks/useSubcategories";
import { SubCategory } from "../../types/sub-category";

type RouteParams = {
  categoryId: number;
  categoryName: string;
  categoryColor: string;
};

export function QuizSubcategoryScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const { categoryId, categoryName, categoryColor } =
    route.params as RouteParams;

  const { data: subcategories, isLoading } = useSubcategories(categoryId);

  function handleSelectSubcategory(sub: SubCategory) {
    navigation.navigate("QuizPlay", {
      subcategoryId: sub.id,
      categoryId,
      categoryName: `${categoryName} - ${sub.name}`,
    });
  }

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center">
          <View className="bg-amber-100 rounded-full p-6 mb-4">
            <ActivityIndicator size="large" color="#F59E0B" />
          </View>
          <Text className="text-lg font-semibold text-gray-800">
            Carregando topicos...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const subcategoriesArray = subcategories || [];

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <LinearGradient
          colors={["#F59E0B", "#D97706"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}
        >
          <View className="flex-row items-center justify-between mb-2">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="bg-white/20 rounded-full p-2"
            >
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <View className="bg-white/20 rounded-full px-4 py-2">
              <Text className="text-white font-bold">
                {subcategoriesArray.length} topicos
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mt-4">
            <View className="bg-white/20 rounded-full p-3 mr-4">
              <Ionicons name="list" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                {categoryName}
              </Text>
              <Text className="text-white/80 text-base mt-1">
                Escolha um topico para o quiz
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de subcategorias */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Topicos disponiveis
          </Text>

          {subcategoriesArray.length === 0 ? (
            <View className="bg-white rounded-2xl p-6 border border-gray-100 items-center">
              <View className="bg-gray-100 rounded-full p-4 mb-3">
                <Ionicons name="alert-circle" size={32} color="#9CA3AF" />
              </View>
              <Text className="text-gray-500 text-center">
                Nenhum topico disponivel para esta materia
              </Text>
            </View>
          ) : (
            subcategoriesArray.map((sub, index) => (
              <TouchableOpacity
                key={sub.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 mb-3 flex-row items-center"
                onPress={() => handleSelectSubcategory(sub)}
                activeOpacity={0.7}
              >
                <View
                  className="w-10 h-10 rounded-full items-center justify-center mr-4"
                  style={{ backgroundColor: `${categoryColor || '#F59E0B'}20` }}
                >
                  <Text
                    className="font-bold text-sm"
                    style={{ color: categoryColor || '#F59E0B' }}
                  >
                    {index + 1}
                  </Text>
                </View>
                <Text className="flex-1 text-gray-800 font-medium text-base">
                  {sub.name}
                </Text>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
