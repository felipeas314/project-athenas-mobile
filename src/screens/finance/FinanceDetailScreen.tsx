import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRoute, useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

type RouteParams = {
  title: string;
  subtitle: string;
  steps: string[];
  color: string;
  icon: string;
};

export function FinanceDetailScreen() {
  const navigation = useNavigation();
  const { title, subtitle, steps, color, icon } = useRoute().params as RouteParams;

  const getBgColor = (hexColor: string) => {
    const colors: Record<string, string> = {
      "#10B981": "#D1FAE5",
      "#3B82F6": "#DBEAFE",
      "#F59E0B": "#FEF3C7",
      "#8B5CF6": "#EDE9FE",
      "#EF4444": "#FEE2E2",
      "#EC4899": "#FCE7F3",
    };
    return colors[hexColor] || "#F3F4F6";
  };

  const bgColor = getBgColor(color);

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["bottom"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header com gradiente */}
        <LinearGradient
          colors={[color, color + "DD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 }}
        >
          <View className="flex-row items-center">
            <View className="bg-white/20 rounded-full p-4 mr-4">
              <Ionicons name={icon as any} size={36} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">{title}</Text>
              <Text className="text-white/80 text-base mt-1">{subtitle}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Dicas */}
        <View className="px-4 -mt-4">
          {steps.map((step, idx) => (
            <View
              key={idx}
              className="bg-white rounded-2xl mb-3 overflow-hidden border border-gray-100"
              style={{ elevation: 2 }}
            >
              <View className="flex-row">
                {/* Número do passo */}
                <View
                  className="w-16 items-center justify-center py-5"
                  style={{ backgroundColor: bgColor }}
                >
                  <Text
                    className="text-3xl font-bold"
                    style={{ color: color }}
                  >
                    {idx + 1}
                  </Text>
                </View>

                {/* Conteúdo */}
                <View className="flex-1 p-4">
                  <Text className="text-gray-800 text-base leading-6">
                    {step}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Desafio */}
        <View className="px-4 mt-4">
          <LinearGradient
            colors={[color + "20", color + "10"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 16, padding: 20, borderWidth: 1, borderColor: color + "30" }}
          >
            <View className="flex-row items-center mb-3">
              <Ionicons name="trophy" size={24} color={color} />
              <Text
                className="text-lg font-bold ml-3"
                style={{ color: color }}
              >
                Desafio da semana
              </Text>
            </View>
            <Text className="text-gray-700 text-base mb-4">
              Coloque em prática pelo menos uma dica desta lição durante os próximos 7 dias. Anote seus resultados!
            </Text>
            <View className="flex-row">
              <View
                className="flex-row items-center px-4 py-2 rounded-full"
                style={{ backgroundColor: color + "20" }}
              >
                <Ionicons name="checkmark-circle" size={18} color={color} />
                <Text
                  className="font-semibold ml-2"
                  style={{ color: color }}
                >
                  Aceitar desafio
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Dica motivacional */}
        <View className="px-4 mt-4">
          <View className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
            <View className="flex-row items-start">
              <View className="bg-amber-100 rounded-full p-2 mr-3">
                <Ionicons name="star" size={24} color="#F59E0B" />
              </View>
              <View className="flex-1">
                <Text className="text-amber-800 font-bold text-base mb-1">
                  Lembre-se
                </Text>
                <Text className="text-amber-700 text-sm leading-5">
                  Pequenas mudanças de hábito hoje podem fazer uma grande diferença no seu futuro financeiro. Cada passo conta!
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recursos adicionais */}
        <View className="px-4 mt-4">
          <Text className="text-gray-900 text-lg font-bold mb-3">
            Continue aprendendo
          </Text>
          <View className="flex-row">
            <TouchableOpacity
              className="flex-1 mr-2 bg-white rounded-2xl p-4 items-center border border-gray-100"
              activeOpacity={0.7}
            >
              <View className="bg-blue-100 rounded-full p-3 mb-2">
                <Ionicons name="book" size={24} color="#3B82F6" />
              </View>
              <Text className="text-gray-700 font-semibold text-sm">
                Mais dicas
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 ml-2 bg-white rounded-2xl p-4 items-center border border-gray-100"
              activeOpacity={0.7}
            >
              <View className="bg-purple-100 rounded-full p-3 mb-2">
                <Ionicons name="calculator" size={24} color="#8B5CF6" />
              </View>
              <Text className="text-gray-700 font-semibold text-sm">
                Calculadora
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Botão flutuante para voltar */}
      <View className="absolute bottom-6 left-4 right-4">
        <TouchableOpacity
          className="bg-gray-900 rounded-2xl py-4 items-center"
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <View className="flex-row items-center">
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            <Text className="text-white font-bold text-lg ml-2">
              Voltar aos temas
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
