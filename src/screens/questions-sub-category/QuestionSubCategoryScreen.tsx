import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useSubcategories } from "../../hooks/useSubcategories";
import { SubCategory } from "../../types/sub-category";

type RouteParams = {
  categoryId: number;
  categoryName?: string;
};

const CATEGORY_COLORS: Record<string, { color: string; bgColor: string; gradientColors: readonly [string, string] }> = {
  Matemática: { color: "#3B82F6", bgColor: "#DBEAFE", gradientColors: ["#3B82F6", "#2563EB"] },
  Português: { color: "#8B5CF6", bgColor: "#EDE9FE", gradientColors: ["#8B5CF6", "#7C3AED"] },
  "Língua Portuguesa": { color: "#8B5CF6", bgColor: "#EDE9FE", gradientColors: ["#8B5CF6", "#7C3AED"] },
  História: { color: "#F59E0B", bgColor: "#FEF3C7", gradientColors: ["#F59E0B", "#D97706"] },
  Geografia: { color: "#10B981", bgColor: "#D1FAE5", gradientColors: ["#10B981", "#059669"] },
  Física: { color: "#EF4444", bgColor: "#FEE2E2", gradientColors: ["#EF4444", "#DC2626"] },
  Química: { color: "#06B6D4", bgColor: "#CFFAFE", gradientColors: ["#06B6D4", "#0891B2"] },
  Biologia: { color: "#22C55E", bgColor: "#DCFCE7", gradientColors: ["#22C55E", "#16A34A"] },
  Ciências: { color: "#0EA5E9", bgColor: "#E0F2FE", gradientColors: ["#0EA5E9", "#0284C7"] },
};

const DEFAULT_COLOR = { color: "#10B981", bgColor: "#D1FAE5", gradientColors: ["#10B981", "#059669"] as const };

function getCategoryStyle(name: string) {
  return CATEGORY_COLORS[name] || DEFAULT_COLOR;
}

export default function QuestionSubCategoryScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { categoryId, categoryName = "Categoria" } = route.params as RouteParams;

  const { data: subcategories, isLoading, error } = useSubcategories(categoryId);
  const categoryStyle = getCategoryStyle(categoryName);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center">
          <View
            className="rounded-full p-6 mb-4"
            style={{ backgroundColor: categoryStyle.bgColor }}
          >
            <ActivityIndicator size="large" color={categoryStyle.color} />
          </View>
          <Text className="text-lg font-semibold text-gray-800">
            Carregando subcategorias...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !subcategories) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center px-6">
          <View className="bg-red-100 rounded-full p-6 mb-4">
            <Ionicons name="alert-circle" size={64} color="#EF4444" />
          </View>
          <Text className="text-2xl font-bold text-gray-800 mt-4 text-center">
            Erro ao carregar
          </Text>
          <Text className="text-gray-500 mt-2 text-center">
            Não foi possível carregar as subcategorias
          </Text>
          <TouchableOpacity
            className="rounded-2xl py-4 px-8 mt-8"
            style={{ backgroundColor: categoryStyle.color }}
            onPress={() => navigation.goBack()}
          >
            <Text className="text-white font-bold">Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header com gradiente */}
        <LinearGradient
          colors={categoryStyle.gradientColors}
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
                {subcategories.length} tópicos
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mt-4">
            <View className="bg-white/20 rounded-full p-3 mr-4">
              <Ionicons name="folder-open" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">{categoryName}</Text>
              <Text className="text-white/80 text-base mt-1">
                Escolha um tópico específico
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de subcategorias */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Subcategorias disponíveis
          </Text>

          {subcategories.map((item: SubCategory) => (
            <TouchableOpacity
              key={item.id}
              className="bg-white rounded-2xl mb-3 overflow-hidden border border-gray-100"
              onPress={() =>
                navigation.push("QuestionsScreen", {
                  subcategoryId: item.id,
                  subcategoryName: item.name,
                  categoryName,
                })
              }
              activeOpacity={0.7}
            >
              <View className="flex-row items-center p-4">
                <View
                  className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                  style={{ backgroundColor: categoryStyle.bgColor }}
                >
                  <Ionicons name="list" size={24} color={categoryStyle.color} />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-900 text-base font-bold">
                    {item.name}
                  </Text>
                </View>
                <View
                  className="w-10 h-10 rounded-full items-center justify-center"
                  style={{ backgroundColor: categoryStyle.bgColor }}
                >
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={categoryStyle.color}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
