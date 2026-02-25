import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useQueryClient } from "@tanstack/react-query";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Question } from "../../types/question";
import { answerQuestion } from "../../services/question-service";
import { useAuthStore } from "../../store/authStore";

type RouteParams = {
  question: Question;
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

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];
const OPTION_COLORS = [
  { color: "#3B82F6", bgColor: "#DBEAFE" },
  { color: "#10B981", bgColor: "#D1FAE5" },
  { color: "#F59E0B", bgColor: "#FEF3C7" },
  { color: "#8B5CF6", bgColor: "#EDE9FE" },
  { color: "#EF4444", bgColor: "#FEE2E2" },
];

function getCategoryStyle(name: string) {
  return CATEGORY_COLORS[name] || DEFAULT_COLOR;
}

export default function QuestionDetail() {
  const route = useRoute();
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const { question, categoryName = "" } = route.params as RouteParams;
  const token = useAuthStore((s) => s.token);
  const categoryStyle = getCategoryStyle(categoryName);

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const options =
    typeof question.options === "string"
      ? JSON.parse(question.options)
      : question.options;

  async function handleAnswer() {
    if (!selectedOption) {
      Alert.alert("Atenção", "Selecione uma opção antes de responder.");
      return;
    }

    setIsSubmitting(true);

    try {
      const correct = selectedOption === question.correctAnswer;
      setIsCorrect(correct);
      setHasAnswered(true);

      if (token) {
        await answerQuestion(question.id, selectedOption);
        queryClient.invalidateQueries({ queryKey: ["questions"] });
      }
    } catch (error) {
      console.error("Erro ao salvar resposta:", error);
      const correct = selectedOption === question.correctAnswer;
      setIsCorrect(correct);
      setHasAnswered(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      {/* Header com gradiente */}
      <LinearGradient
        colors={categoryStyle.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 24 }}
      >
        <View className="flex-row items-center justify-between">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="bg-white/20 rounded-full p-2"
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View className="flex-row items-center bg-white/20 rounded-full px-4 py-2">
            <Ionicons name="school" size={16} color="#FFFFFF" />
            <Text className="text-white font-semibold ml-2">{categoryName}</Text>
          </View>
          <View className="w-10" />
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
            <View
              className="rounded-full p-2 mr-3"
              style={{ backgroundColor: categoryStyle.bgColor }}
            >
              <Ionicons name="help-circle" size={20} color={categoryStyle.color} />
            </View>
            <View className="flex-1">
              <Text className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                Questão
              </Text>
            </View>
          </View>
          <Text className="text-lg font-semibold text-gray-800 leading-7">
            {question.title}
          </Text>
          {question.description && (
            <Text className="text-gray-600 mt-3 leading-6">
              {question.description}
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
            const isCorrectAnswer = letter === question.correctAnswer;
            const isWrongSelected =
              hasAnswered && isSelected && !isCorrectAnswer;

            let bgColor = "#FFFFFF";
            let borderColor = "#E5E7EB";
            let textColor = "#374151";
            let letterBgColor = "#F3F4F6";
            let letterTextColor = "#6B7280";

            if (hasAnswered) {
              if (isCorrectAnswer) {
                bgColor = "#DCFCE7";
                borderColor = "#22C55E";
                textColor = "#166534";
                letterBgColor = "#22C55E";
                letterTextColor = "#FFFFFF";
              } else if (isWrongSelected) {
                bgColor = "#FEE2E2";
                borderColor = "#EF4444";
                textColor = "#991B1B";
                letterBgColor = "#EF4444";
                letterTextColor = "#FFFFFF";
              } else {
                bgColor = "#F9FAFB";
                borderColor = "#E5E7EB";
                textColor = "#9CA3AF";
              }
            } else if (isSelected) {
              bgColor = colors.bgColor;
              borderColor = colors.color;
              textColor = colors.color;
              letterBgColor = colors.color;
              letterTextColor = "#FFFFFF";
            }

            return (
              <TouchableOpacity
                key={index}
                className="mb-3"
                onPress={() => !hasAnswered && setSelectedOption(letter)}
                disabled={hasAnswered}
                activeOpacity={hasAnswered ? 1 : 0.7}
              >
                <View
                  className="flex-row items-center p-4 rounded-2xl border-2"
                  style={{ backgroundColor: bgColor, borderColor }}
                >
                  <View
                    className="w-10 h-10 rounded-xl items-center justify-center mr-4"
                    style={{ backgroundColor: letterBgColor }}
                  >
                    <Text
                      className="font-bold text-lg"
                      style={{ color: letterTextColor }}
                    >
                      {letter}
                    </Text>
                  </View>
                  <Text className="flex-1 text-base" style={{ color: textColor }}>
                    {option}
                  </Text>
                  {hasAnswered && isCorrectAnswer && (
                    <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
                  )}
                  {hasAnswered && isWrongSelected && (
                    <Ionicons name="close-circle" size={24} color="#EF4444" />
                  )}
                  {!hasAnswered && isSelected && (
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

        {/* Result Card */}
        {hasAnswered && (
          <View
            className="rounded-2xl p-5 mb-6 border"
            style={{
              backgroundColor: isCorrect ? "#DCFCE7" : "#FEE2E2",
              borderColor: isCorrect ? "#86EFAC" : "#FECACA",
            }}
          >
            <View className="flex-row items-center mb-3">
              <View
                className="w-14 h-14 rounded-full items-center justify-center"
                style={{ backgroundColor: isCorrect ? "#BBF7D0" : "#FECACA" }}
              >
                <Ionicons
                  name={isCorrect ? "checkmark-circle" : "close-circle"}
                  size={36}
                  color={isCorrect ? "#22C55E" : "#EF4444"}
                />
              </View>
              <View className="ml-4 flex-1">
                <Text
                  className="text-xl font-bold"
                  style={{ color: isCorrect ? "#166534" : "#991B1B" }}
                >
                  {isCorrect ? "Parabéns! Você acertou!" : "Resposta incorreta"}
                </Text>
                {!isCorrect && (
                  <Text className="text-red-700 text-sm mt-1">
                    Resposta correta:{" "}
                    <Text className="font-bold">{question.correctAnswer}</Text>
                  </Text>
                )}
              </View>
            </View>

            {question.explanation && (
              <View className="mt-3 pt-3 border-t border-gray-200">
                <View className="flex-row items-start">
                  <View
                    className="rounded-full p-2 mr-3"
                    style={{
                      backgroundColor: isCorrect ? "#BBF7D0" : "#FECACA",
                    }}
                  >
                    <Ionicons
                      name="book"
                      size={18}
                      color={isCorrect ? "#166534" : "#991B1B"}
                    />
                  </View>
                  <View className="flex-1">
                    <Text
                      className="font-semibold mb-1"
                      style={{ color: isCorrect ? "#166534" : "#991B1B" }}
                    >
                      Explicação
                    </Text>
                    <Text
                      className="leading-6"
                      style={{ color: isCorrect ? "#15803D" : "#B91C1C" }}
                    >
                      {question.explanation}
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </View>
        )}

        {/* Action Buttons */}
        {!hasAnswered ? (
          <>
            <TouchableOpacity
              className="py-4 rounded-2xl items-center flex-row justify-center"
              style={{
                backgroundColor: selectedOption ? categoryStyle.color : "#D1D5DB",
              }}
              onPress={handleAnswer}
              disabled={!selectedOption || isSubmitting}
              activeOpacity={0.8}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text className="text-white font-bold text-lg mr-2">
                    Confirmar Resposta
                  </Text>
                  <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-white rounded-2xl py-4 mt-3 flex-row items-center justify-center border border-gray-200"
              onPress={() => navigation.goBack()}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={20} color="#6B7280" />
              <Text className="text-gray-600 font-bold text-base ml-2">
                Voltar para lista
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            className="py-4 rounded-2xl items-center flex-row justify-center"
            style={{ backgroundColor: categoryStyle.color }}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
            <Text className="text-white font-bold text-base ml-2">
              Próxima questão
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
