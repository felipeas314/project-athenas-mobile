import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useCategories } from "../../hooks/useCategories";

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

const DEFAULT_COLOR = { color: "#3B82F6", bgColor: "#DBEAFE" };

function getCategoryColors(name: string) {
  return CATEGORY_COLORS[name] || DEFAULT_COLOR;
}

export function ReviewCategoryScreen() {
  const navigation = useNavigation<any>();
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center">
          <View className="bg-blue-100 rounded-full p-6 mb-4">
            <ActivityIndicator size="large" color="#3B82F6" />
          </View>
          <Text className="text-lg font-semibold text-gray-800">
            Carregando categorias...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !categories) {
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
            Não foi possível carregar as categorias
          </Text>
          <TouchableOpacity
            className="bg-blue-500 rounded-2xl py-4 px-8 mt-8"
            onPress={() => navigation.goBack()}
          >
            <Text className="text-white font-bold">Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const categoriesArray = categories || [];
  const rows: typeof categories = [];
  for (let i = 0; i < categoriesArray.length; i += 2) {
    rows.push(...categoriesArray.slice(i, i + 2));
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
          colors={["#3B82F6", "#2563EB"]}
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
              <Ionicons name="refresh-circle" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">Revisão</Text>
              <Text className="text-white/80 text-base mt-1">
                Revise questões que você errou
              </Text>
            </View>
          </View>

          {/* Info card */}
          <View className="bg-white/20 rounded-2xl p-4 mt-4">
            <View className="flex-row items-center">
              <Ionicons name="information-circle" size={24} color="#FFFFFF" />
              <Text className="text-white font-medium ml-3 flex-1">
                Priorizamos as questões que você errou anteriormente
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de categorias */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Escolha uma matéria
          </Text>

          {categoriesArray.map((category, index) => {
            const colors = getCategoryColors(category.name);
            return (
              <TouchableOpacity
                key={category.id}
                className="bg-white rounded-2xl mb-3 overflow-hidden border border-gray-100"
                onPress={() =>
                  navigation.navigate("ReviewPlay", {
                    categoryId: category.id,
                    categoryName: category.name,
                  })
                }
                activeOpacity={0.7}
              >
                <View className="flex-row items-center p-4">
                  <View
                    className="w-14 h-14 rounded-xl items-center justify-center mr-4"
                    style={{ backgroundColor: colors.bgColor }}
                  >
                    <Ionicons
                      name={category.icon as any || "book"}
                      size={28}
                      color={colors.color}
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-gray-900 text-lg font-bold">
                      {category.name}
                    </Text>
                    <Text className="text-gray-500 text-sm mt-0.5">
                      Revise suas questões
                    </Text>
                  </View>
                  <View
                    className="w-10 h-10 rounded-full items-center justify-center"
                    style={{ backgroundColor: colors.bgColor }}
                  >
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={colors.color}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Dica */}
        <View className="px-4 mt-2">
          <View className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <View className="flex-row items-start">
              <View className="bg-blue-100 rounded-full p-2 mr-3">
                <Ionicons name="bulb" size={24} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-blue-800 font-bold text-base mb-1">
                  Por que revisar?
                </Text>
                <Text className="text-blue-700 text-sm leading-5">
                  A revisão espaçada é comprovadamente uma das melhores técnicas
                  para memorização de longo prazo!
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
