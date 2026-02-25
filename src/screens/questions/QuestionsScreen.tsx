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
import { useQuestions } from "../../hooks/useQuestions";
import { Question } from "../../types/question";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

type RouteParams = {
  subcategoryId: number;
  subcategoryName?: string;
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

export default function QuestionsScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const {
    subcategoryId,
    subcategoryName = "Questões",
    categoryName = "",
  } = route.params as RouteParams;

  const { data, isLoading, error } = useQuestions(subcategoryId);
  const categoryStyle = getCategoryStyle(categoryName);

  const questions = data?.questions || [];
  const allCompleted = data?.allCompleted || false;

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
            Carregando questões...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center px-6">
          <View className="bg-red-100 rounded-full p-6 mb-4">
            <Ionicons name="alert-circle" size={64} color="#EF4444" />
          </View>
          <Text className="text-2xl font-bold text-gray-800 mt-4 text-center">
            Erro ao carregar questões
          </Text>
          <Text className="text-gray-500 mt-2 text-center">
            Tente novamente mais tarde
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

  if (allCompleted) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <LinearGradient
          colors={["#22C55E", "#16A34A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 48 }}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="bg-white/20 rounded-full p-2 self-start mb-4"
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <View className="items-center">
            <View
              className="rounded-full p-6 mb-4"
              style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
            >
              <Text className="text-6xl">🏆</Text>
            </View>
            <Text className="text-3xl font-bold text-white text-center mb-2">
              Parabéns!
            </Text>
            <Text className="text-white/90 text-center text-base">
              Você resolveu todas as questões de {subcategoryName}!
            </Text>
          </View>
        </LinearGradient>

        <View className="px-4 -mt-4 flex-1">
          <View className="bg-white rounded-3xl p-6 border border-gray-100">
            <View className="flex-row items-center mb-4">
              <View className="bg-green-100 rounded-full p-2 mr-3">
                <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
              </View>
              <Text className="text-gray-800 flex-1">
                Continue estudando outras subcategorias para ampliar seus
                conhecimentos.
              </Text>
            </View>

            <TouchableOpacity
              className="rounded-2xl py-4 w-full flex-row items-center justify-center"
              style={{ backgroundColor: categoryStyle.color }}
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
              <Text className="text-white font-bold text-base ml-2">
                Voltar para subcategorias
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <LinearGradient
          colors={categoryStyle.gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="bg-white/20 rounded-full p-2 self-start"
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </LinearGradient>

        <View className="flex-1 justify-center items-center px-6">
          <View className="bg-gray-100 rounded-full p-6 mb-4">
            <Ionicons name="document-text" size={64} color="#9CA3AF" />
          </View>
          <Text className="text-2xl font-bold text-gray-800 mt-4 text-center">
            Nenhuma questão encontrada
          </Text>
          <Text className="text-gray-500 mt-2 text-center">
            Ainda não há questões nesta subcategoria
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

  function handleQuestionPress(question: Question) {
    navigation.navigate("QuestionDetail", { question, categoryName });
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
                {questions.length}{" "}
                {questions.length === 1 ? "questão" : "questões"}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center mt-4">
            <View className="bg-white/20 rounded-full p-3 mr-4">
              <Ionicons name="help-circle" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                {subcategoryName}
              </Text>
              <Text className="text-white/80 text-base mt-1">
                {categoryName}
              </Text>
            </View>
          </View>

          {/* Info card */}
          <View className="bg-white/20 rounded-2xl p-4 mt-4">
            <View className="flex-row items-center">
              <Ionicons name="information-circle" size={24} color="#FFFFFF" />
              <Text className="text-white font-medium ml-3 flex-1">
                Responda as questões para acompanhar seu progresso
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de questões */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Questões pendentes
          </Text>

          {questions.map((question, index) => (
            <TouchableOpacity
              key={question.id}
              className="bg-white rounded-2xl mb-3 overflow-hidden border border-gray-100"
              onPress={() => handleQuestionPress(question)}
              activeOpacity={0.7}
            >
              <View className="flex-row items-start p-4">
                <View
                  className="w-10 h-10 rounded-xl items-center justify-center mr-3"
                  style={{ backgroundColor: categoryStyle.color }}
                >
                  <Text className="text-white font-bold text-sm">
                    {index + 1}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-gray-800 leading-6 mb-1">
                    {question.title}
                  </Text>
                  {question.description && (
                    <Text
                      className="text-gray-500 text-sm"
                      numberOfLines={2}
                    >
                      {question.description}
                    </Text>
                  )}
                </View>
                <View
                  className="w-8 h-8 rounded-full items-center justify-center ml-2"
                  style={{ backgroundColor: categoryStyle.bgColor }}
                >
                  <Ionicons
                    name="chevron-forward"
                    size={18}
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
