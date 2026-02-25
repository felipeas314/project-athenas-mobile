import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useReviewQuestions } from "../../hooks/useReviewQuestions";
import { updateReviewAnswer } from "../../services/review-service";

type RouteParams = {
  categoryId: number;
  categoryName: string;
};

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];
const OPTION_COLORS = [
  { color: "#3B82F6", bgColor: "#DBEAFE" },
  { color: "#10B981", bgColor: "#D1FAE5" },
  { color: "#F59E0B", bgColor: "#FEF3C7" },
  { color: "#8B5CF6", bgColor: "#EDE9FE" },
  { color: "#EF4444", bgColor: "#FEE2E2" },
];

export function ReviewPlayScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { categoryId, categoryName } = route.params as RouteParams;

  const { data: questions, isLoading, error } = useReviewQuestions(categoryId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<
    {
      questionId: number;
      questionTitle: string;
      isCorrect: boolean;
      userAnswer: string;
      userAnswerText: string;
      correctAnswer: string;
      correctAnswerText: string;
    }[]
  >([]);

  const currentQuestion = questions?.[currentIndex];
  const totalQuestions = questions?.length || 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const progressPercentage = ((currentIndex + 1) / totalQuestions) * 100;

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center">
          <View className="bg-blue-100 rounded-full p-6 mb-4">
            <ActivityIndicator size="large" color="#3B82F6" />
          </View>
          <Text className="text-lg font-semibold text-gray-800">
            Carregando questões...
          </Text>
          <Text className="mt-2 text-gray-500">{categoryName}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !questions || questions.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <LinearGradient
          colors={["#3B82F6", "#2563EB"]}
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
          <View className="bg-green-100 rounded-full p-6 mb-4">
            <Ionicons name="checkmark-circle" size={64} color="#22C55E" />
          </View>
          <Text className="text-2xl font-bold text-green-600 mt-4 text-center">
            Nenhuma questão para revisar
          </Text>
          <Text className="text-gray-500 mt-2 text-center">
            Você ainda não respondeu questões nesta categoria ou já revisou
            todas. Faça um quiz primeiro!
          </Text>
          <TouchableOpacity
            className="bg-blue-500 rounded-2xl py-4 px-8 mt-8 flex-row items-center"
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
            <Text className="text-white font-bold ml-2">Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const options =
    typeof currentQuestion?.options === "string"
      ? JSON.parse(currentQuestion.options)
      : currentQuestion?.options || [];

  function handleSelectOption(letter: string) {
    setSelectedOption(letter);
  }

  async function handleNextQuestion() {
    if (!selectedOption || !currentQuestion) return;

    const userAnswerIndex = OPTION_LETTERS.indexOf(selectedOption);
    const correctAnswerIndex = OPTION_LETTERS.indexOf(
      currentQuestion.correctAnswer
    );

    try {
      await updateReviewAnswer(currentQuestion.id, selectedOption);
    } catch (err) {
      console.error("Erro ao atualizar resposta:", err);
    }

    const newAnswer = {
      questionId: currentQuestion.id,
      questionTitle: currentQuestion.title,
      isCorrect: selectedOption === currentQuestion.correctAnswer,
      userAnswer: selectedOption,
      userAnswerText: options[userAnswerIndex] || "",
      correctAnswer: currentQuestion.correctAnswer,
      correctAnswerText: options[correctAnswerIndex] || "",
    };
    const allAnswers = [...answers, newAnswer];

    if (isLastQuestion) {
      const correctCount = allAnswers.filter((a) => a.isCorrect).length;

      navigation.replace("ReviewResult", {
        categoryId,
        categoryName,
        totalQuestions,
        correctCount,
        answers: allAnswers,
      });
    } else {
      setAnswers(allAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      {/* Header com gradiente */}
      <LinearGradient
        colors={["#3B82F6", "#2563EB"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="bg-white/20 rounded-full p-2"
          >
            <Ionicons name="close" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View className="flex-row items-center bg-white/20 rounded-full px-4 py-2">
            <Ionicons name="refresh-circle" size={16} color="#FFFFFF" />
            <Text className="text-white font-semibold ml-2">{categoryName}</Text>
          </View>
          <View className="w-10" />
        </View>

        <View className="items-center">
          <Text className="text-white/80 text-sm mb-1">Questão</Text>
          <View className="flex-row items-baseline">
            <Text className="text-4xl font-bold text-white">
              {currentIndex + 1}
            </Text>
            <Text className="text-white/80 text-lg ml-1">/ {totalQuestions}</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View className="mt-4">
          <View className="h-3 bg-white/30 rounded-full overflow-hidden">
            <View
              className="h-3 bg-white rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Question Card */}
        <View className="bg-white rounded-2xl p-5 border border-gray-100 mb-6 -mt-4">
          <View className="flex-row items-start mb-3">
            <View className="bg-blue-100 rounded-full p-2 mr-3">
              <Ionicons name="help-circle" size={20} color="#3B82F6" />
            </View>
            <View className="flex-1">
              <Text className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Revisão
              </Text>
            </View>
          </View>
          <Text className="text-lg font-semibold text-gray-800 leading-7">
            {currentQuestion?.title}
          </Text>
          {currentQuestion?.description && (
            <Text className="text-gray-600 mt-3 leading-6">
              {currentQuestion.description}
            </Text>
          )}
        </View>

        {/* Options */}
        <View className="mb-6">
          <Text className="text-sm text-gray-500 mb-3 px-1">
            Selecione uma alternativa:
          </Text>
          {options.map((option: string, index: number) => {
            const letter = OPTION_LETTERS[index];
            const colors = OPTION_COLORS[index];
            const isSelected = selectedOption === letter;

            return (
              <TouchableOpacity
                key={index}
                className="mb-3"
                onPress={() => handleSelectOption(letter)}
                activeOpacity={0.7}
              >
                <View
                  className="flex-row items-center p-4 rounded-2xl border-2"
                  style={{
                    backgroundColor: isSelected ? colors.bgColor : "#FFFFFF",
                    borderColor: isSelected ? colors.color : "#E5E7EB",
                  }}
                >
                  <View
                    className="w-10 h-10 rounded-xl items-center justify-center mr-4"
                    style={{
                      backgroundColor: isSelected ? colors.color : "#F3F4F6",
                    }}
                  >
                    <Text
                      className="font-bold text-lg"
                      style={{ color: isSelected ? "#FFFFFF" : "#6B7280" }}
                    >
                      {letter}
                    </Text>
                  </View>
                  <Text
                    className="flex-1 text-base"
                    style={{ color: isSelected ? colors.color : "#374151" }}
                  >
                    {option}
                  </Text>
                  {isSelected && (
                    <View
                      className="w-6 h-6 rounded-full items-center justify-center"
                      style={{ backgroundColor: colors.color }}
                    >
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Action Button */}
        <TouchableOpacity
          className="py-4 rounded-2xl items-center flex-row justify-center"
          style={{
            backgroundColor: selectedOption ? "#3B82F6" : "#D1D5DB",
          }}
          onPress={handleNextQuestion}
          disabled={!selectedOption}
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-lg mr-2">
            {isLastQuestion ? "Finalizar Revisão" : "Próxima Questão"}
          </Text>
          <Ionicons
            name={isLastQuestion ? "checkmark-circle" : "arrow-forward-circle"}
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
