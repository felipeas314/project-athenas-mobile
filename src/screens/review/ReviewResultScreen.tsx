import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

type AnswerDetail = {
  questionId: number;
  questionTitle: string;
  isCorrect: boolean;
  userAnswer: string;
  userAnswerText: string;
  correctAnswer: string;
  correctAnswerText: string;
};

type RouteParams = {
  categoryId: number;
  categoryName: string;
  totalQuestions: number;
  correctCount: number;
  answers: AnswerDetail[];
};

export function ReviewResultScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { categoryId, categoryName, totalQuestions, correctCount, answers } =
    route.params as RouteParams;
  const [showDetails, setShowDetails] = useState(false);

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const wrongAnswers = answers.filter((a) => !a.isCorrect);
  const correctAnswers = answers.filter((a) => a.isCorrect);

  function getResultInfo() {
    if (percentage >= 90) {
      return {
        icon: "trophy" as const,
        color: "#F59E0B",
        bgColor: "#FEF3C7",
        gradientColors: ["#F59E0B", "#D97706"] as const,
        title: "Excelente Revisão!",
        message: "Você dominou o conteúdo! Continue assim!",
        emoji: "🏆",
      };
    } else if (percentage >= 70) {
      return {
        icon: "star" as const,
        color: "#22C55E",
        bgColor: "#DCFCE7",
        gradientColors: ["#22C55E", "#16A34A"] as const,
        title: "Ótima Revisão!",
        message: "Você está melhorando! As questões erradas foram atualizadas.",
        emoji: "⭐",
      };
    } else if (percentage >= 50) {
      return {
        icon: "thumbs-up" as const,
        color: "#3B82F6",
        bgColor: "#DBEAFE",
        gradientColors: ["#3B82F6", "#2563EB"] as const,
        title: "Continue Revisando!",
        message: "Revise novamente para fixar melhor o conteúdo.",
        emoji: "👍",
      };
    } else {
      return {
        icon: "book" as const,
        color: "#8B5CF6",
        bgColor: "#EDE9FE",
        gradientColors: ["#8B5CF6", "#7C3AED"] as const,
        title: "Precisa Estudar Mais",
        message: "Revise o conteúdo e tente novamente.",
        emoji: "📚",
      };
    }
  }

  const resultInfo = getResultInfo();

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      {/* Header com gradiente baseado no resultado */}
      <LinearGradient
        colors={resultInfo.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 48 }}
      >
        <View className="items-center">
          <View
            className="rounded-full p-6 mb-4"
            style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
          >
            <Text className="text-6xl">{resultInfo.emoji}</Text>
          </View>
          <Text className="text-3xl font-bold text-white text-center mb-2">
            {resultInfo.title}
          </Text>
          <Text className="text-white/90 text-center text-base">
            {resultInfo.message}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Score Card flutuante */}
        <View className="px-4 -mt-8">
          <View className="bg-white rounded-3xl p-6 border border-gray-100">
            <Text className="text-center text-gray-500 font-medium mb-2">
              Revisão de {categoryName}
            </Text>

            {/* Círculo de progresso */}
            <View className="items-center my-4">
              <View
                className="w-32 h-32 rounded-full items-center justify-center border-8"
                style={{ borderColor: resultInfo.color }}
              >
                <Text
                  className="text-4xl font-bold"
                  style={{ color: resultInfo.color }}
                >
                  {percentage}%
                </Text>
              </View>
            </View>

            {/* Stats em cards */}
            <View className="flex-row justify-between mt-4">
              <View
                className="flex-1 items-center py-4 rounded-2xl mx-1"
                style={{ backgroundColor: "#DCFCE7" }}
              >
                <View className="flex-row items-center mb-1">
                  <Ionicons name="checkmark-circle" size={20} color="#22C55E" />
                </View>
                <Text className="text-2xl font-bold text-green-600">
                  {correctCount}
                </Text>
                <Text className="text-green-600 text-xs font-medium">
                  Acertos
                </Text>
              </View>

              <View
                className="flex-1 items-center py-4 rounded-2xl mx-1"
                style={{ backgroundColor: "#FEE2E2" }}
              >
                <View className="flex-row items-center mb-1">
                  <Ionicons name="close-circle" size={20} color="#EF4444" />
                </View>
                <Text className="text-2xl font-bold text-red-500">
                  {totalQuestions - correctCount}
                </Text>
                <Text className="text-red-500 text-xs font-medium">Erros</Text>
              </View>

              <View
                className="flex-1 items-center py-4 rounded-2xl mx-1"
                style={{ backgroundColor: "#DBEAFE" }}
              >
                <View className="flex-row items-center mb-1">
                  <Ionicons name="help-circle" size={20} color="#3B82F6" />
                </View>
                <Text className="text-2xl font-bold text-blue-600">
                  {totalQuestions}
                </Text>
                <Text className="text-blue-600 text-xs font-medium">Total</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Info about updated answers */}
        <View className="px-4 mt-4">
          <View className="bg-green-50 rounded-2xl p-4 border border-green-100">
            <View className="flex-row items-center">
              <View className="bg-green-100 rounded-full p-2 mr-3">
                <Ionicons name="checkmark-circle" size={20} color="#22C55E" />
              </View>
              <Text className="text-green-800 flex-1 text-sm">
                As questões que você acertou foram atualizadas no seu histórico!
              </Text>
            </View>
          </View>
        </View>

        {/* Toggle Details Button */}
        <View className="px-4 mt-4">
          <TouchableOpacity
            className="bg-white rounded-2xl p-4 w-full flex-row items-center justify-between border border-gray-100"
            onPress={() => setShowDetails(!showDetails)}
          >
            <View className="flex-row items-center">
              <View className="bg-blue-100 rounded-full p-2 mr-3">
                <Ionicons name="list" size={20} color="#3B82F6" />
              </View>
              <Text className="text-gray-800 font-semibold">
                Detalhes das Questões
              </Text>
            </View>
            <Ionicons
              name={showDetails ? "chevron-up" : "chevron-down"}
              size={24}
              color="#6B7280"
            />
          </TouchableOpacity>
        </View>

        {/* Questions Details */}
        {showDetails && (
          <View className="px-4 mt-4">
            {/* Wrong Answers Section */}
            {wrongAnswers.length > 0 && (
              <View className="mb-4">
                <View className="flex-row items-center mb-3">
                  <View className="bg-red-100 rounded-full p-2 mr-2">
                    <Ionicons name="close" size={16} color="#EF4444" />
                  </View>
                  <Text className="text-lg font-bold text-gray-800">
                    Erradas ({wrongAnswers.length})
                  </Text>
                </View>
                {wrongAnswers.map((answer, index) => (
                  <View
                    key={answer.questionId}
                    className="bg-white rounded-2xl p-4 mb-3 border-l-4 border border-gray-100"
                    style={{ borderLeftColor: "#EF4444" }}
                  >
                    <Text className="text-gray-800 font-medium mb-3 leading-6">
                      {index + 1}. {answer.questionTitle}
                    </Text>
                    <View className="bg-red-50 rounded-xl p-3 mb-2">
                      <Text className="text-red-600 text-xs font-semibold mb-1">
                        SUA RESPOSTA
                      </Text>
                      <Text className="text-red-700">
                        {answer.userAnswer}) {answer.userAnswerText}
                      </Text>
                    </View>
                    <View className="bg-green-50 rounded-xl p-3">
                      <Text className="text-green-600 text-xs font-semibold mb-1">
                        RESPOSTA CORRETA
                      </Text>
                      <Text className="text-green-700">
                        {answer.correctAnswer}) {answer.correctAnswerText}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Correct Answers Section */}
            {correctAnswers.length > 0 && (
              <View>
                <View className="flex-row items-center mb-3">
                  <View className="bg-green-100 rounded-full p-2 mr-2">
                    <Ionicons name="checkmark" size={16} color="#22C55E" />
                  </View>
                  <Text className="text-lg font-bold text-gray-800">
                    Corretas ({correctAnswers.length})
                  </Text>
                </View>
                {correctAnswers.map((answer, index) => (
                  <View
                    key={answer.questionId}
                    className="bg-white rounded-2xl p-4 mb-3 border-l-4 border border-gray-100"
                    style={{ borderLeftColor: "#22C55E" }}
                  >
                    <Text className="text-gray-800 font-medium mb-2 leading-6">
                      {index + 1}. {answer.questionTitle}
                    </Text>
                    <View className="bg-green-50 rounded-xl p-3">
                      <Text className="text-green-600 text-xs font-semibold mb-1">
                        SUA RESPOSTA
                      </Text>
                      <Text className="text-green-700">
                        {answer.correctAnswer}) {answer.correctAnswerText}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Actions */}
        <View className="px-4 mt-6">
          <TouchableOpacity
            className="rounded-2xl py-4 w-full flex-row items-center justify-center mb-3"
            style={{ backgroundColor: resultInfo.color }}
            onPress={() =>
              navigation.replace("ReviewPlay", {
                categoryId,
                categoryName,
              })
            }
            activeOpacity={0.8}
          >
            <Ionicons name="refresh" size={22} color="#FFFFFF" />
            <Text className="text-white font-bold text-base ml-2">
              Revisar Novamente
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-white rounded-2xl py-4 w-full flex-row items-center justify-center border border-gray-200"
            onPress={() => navigation.navigate("Home")}
            activeOpacity={0.8}
          >
            <Ionicons name="home" size={22} color={resultInfo.color} />
            <Text
              className="font-bold text-base ml-2"
              style={{ color: resultInfo.color }}
            >
              Voltar ao Início
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
