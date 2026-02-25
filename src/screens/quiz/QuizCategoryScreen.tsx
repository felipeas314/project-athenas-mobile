import React from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useCategories } from "../../hooks/useCategories";
import { useNavigation } from "@react-navigation/native";
import { Category } from "../../types/category";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const CATEGORY_COLORS: Record<string, { color: string; bgColor: string }> = {
  "Língua Portuguesa": { color: "#8B5CF6", bgColor: "#EDE9FE" },
  Português: { color: "#8B5CF6", bgColor: "#EDE9FE" },
  Matemática: { color: "#3B82F6", bgColor: "#DBEAFE" },
  História: { color: "#F59E0B", bgColor: "#FEF3C7" },
  Geografia: { color: "#10B981", bgColor: "#D1FAE5" },
  Física: { color: "#EF4444", bgColor: "#FEE2E2" },
  Química: { color: "#06B6D4", bgColor: "#CFFAFE" },
  Biologia: { color: "#22C55E", bgColor: "#DCFCE7" },
  Ciências: { color: "#0EA5E9", bgColor: "#E0F2FE" },
  Literatura: { color: "#EC4899", bgColor: "#FCE7F3" },
  Filosofia: { color: "#6366F1", bgColor: "#E0E7FF" },
  Sociologia: { color: "#14B8A6", bgColor: "#CCFBF1" },
  Inglês: { color: "#F97316", bgColor: "#FFEDD5" },
  Atualidades: { color: "#84CC16", bgColor: "#ECFCCB" },
};

const DEFAULT_COLOR = { color: "#1E40AF", bgColor: "#DBEAFE" };

function getCategoryColors(name: string) {
  return CATEGORY_COLORS[name] || DEFAULT_COLOR;
}

export function QuizCategoryScreen() {
  const { data: categories, isLoading } = useCategories();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center">
          <View className="bg-amber-100 rounded-full p-6 mb-4">
            <ActivityIndicator size="large" color="#F59E0B" />
          </View>
          <Text className="text-lg font-semibold text-gray-800">
            Carregando categorias...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  function handleStartQuiz(category: Category) {
    const colors = getCategoryColors(category.name);
    navigation.navigate("QuizSubcategory", {
      categoryId: category.id,
      categoryName: category.name,
      categoryColor: colors.color,
    });
  }

  function renderCategoryCard(item: Category, index: number) {
    const colors = getCategoryColors(item.name);
    return (
      <TouchableOpacity
        key={item.id}
        className="bg-white rounded-2xl overflow-hidden border border-gray-100"
        style={{
          width: CARD_WIDTH,
          marginLeft: index % 2 === 0 ? 0 : 8,
          marginRight: index % 2 === 0 ? 8 : 0,
          marginBottom: 16,
        }}
        onPress={() => handleStartQuiz(item)}
        activeOpacity={0.7}
      >
        <View
          style={{ backgroundColor: colors.bgColor }}
          className="items-center justify-center py-5"
        >
          <View
            style={{ backgroundColor: colors.color }}
            className="w-14 h-14 rounded-full items-center justify-center"
          >
            <Ionicons name={item.icon as any} size={28} color="#FFFFFF" />
          </View>
        </View>
        <View className="p-3">
          <Text
            className="text-center font-bold text-sm text-gray-800"
            numberOfLines={2}
          >
            {item.name}
          </Text>
          <Text className="text-center text-gray-500 text-xs mt-1">
            10 questões
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  const categoriesArray = categories || [];
  const rows: Category[][] = [];
  for (let i = 0; i < categoriesArray.length; i += 2) {
    rows.push(categoriesArray.slice(i, i + 2));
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
                {categoriesArray.length} matérias
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mt-4">
            <View className="bg-white/20 rounded-full p-3 mr-4">
              <Ionicons name="trophy" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                Quiz de Conhecimentos
              </Text>
              <Text className="text-white/80 text-base mt-1">
                Teste seus conhecimentos!
              </Text>
            </View>
          </View>

          {/* Stats rápidas */}
          <View className="bg-white/20 rounded-2xl p-4 mt-4">
            <View className="flex-row items-center justify-around">
              <View className="items-center">
                <Text className="text-white text-2xl font-bold">10</Text>
                <Text className="text-white/80 text-sm">Questões</Text>
              </View>
              <View className="w-px h-8 bg-white/30" />
              <View className="items-center">
                <Text className="text-white text-2xl font-bold">4</Text>
                <Text className="text-white/80 text-sm">Alternativas</Text>
              </View>
              <View className="w-px h-8 bg-white/30" />
              <View className="items-center">
                <Ionicons name="infinite" size={24} color="#FFFFFF" />
                <Text className="text-white/80 text-sm">Sem tempo</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de categorias */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Escolha uma matéria
          </Text>

          {rows.map((row, rowIndex) => (
            <View key={rowIndex} className="flex-row">
              {row.map((item, itemIndex) =>
                renderCategoryCard(item, rowIndex * 2 + itemIndex)
              )}
              {row.length === 1 && (
                <View style={{ width: CARD_WIDTH, marginLeft: 8 }} />
              )}
            </View>
          ))}
        </View>

        {/* Dica */}
        <View className="px-4 mt-2">
          <View className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
            <View className="flex-row items-start">
              <View className="bg-amber-100 rounded-full p-2 mr-3">
                <Ionicons name="bulb" size={24} color="#F59E0B" />
              </View>
              <View className="flex-1">
                <Text className="text-amber-800 font-bold text-base mb-1">
                  Dica
                </Text>
                <Text className="text-amber-700 text-sm leading-5">
                  Quanto mais quizzes você fizer, mais preparado estará para o
                  ENEM! Pratique todos os dias.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
