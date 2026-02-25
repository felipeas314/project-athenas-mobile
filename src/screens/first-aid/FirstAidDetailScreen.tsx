import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Linking } from "react-native";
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

export function FirstAidDetailScreen() {
  const navigation = useNavigation();
  const { title, subtitle, steps, color, icon } = useRoute().params as RouteParams;

  const getBgColor = (hexColor: string) => {
    const colors: Record<string, string> = {
      "#EF4444": "#FEE2E2",
      "#F97316": "#FFEDD5",
      "#8B5CF6": "#EDE9FE",
      "#EC4899": "#FCE7F3",
      "#3B82F6": "#DBEAFE",
      "#6366F1": "#E0E7FF",
      "#0EA5E9": "#E0F2FE",
      "#FBBF24": "#FEF3C7",
      "#84CC16": "#ECFCCB",
      "#F59E0B": "#FEF3C7",
      "#7C3AED": "#EDE9FE",
      "#DC2626": "#FEE2E2",
      "#14B8A6": "#CCFBF1",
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

        {/* Passos */}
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

        {/* Card de emergência */}
        <View className="px-4 mt-4">
          <View
            className="rounded-2xl p-5"
            style={{ backgroundColor: bgColor }}
          >
            <View className="flex-row items-center mb-3">
              <Ionicons name="call" size={24} color={color} />
              <Text
                className="text-lg font-bold ml-3"
                style={{ color: color }}
              >
                Precisa de ajuda?
              </Text>
            </View>
            <Text className="text-gray-700 text-base mb-4">
              Em caso de emergência, ligue imediatamente para o SAMU.
            </Text>
            <TouchableOpacity
              className="rounded-xl py-4 items-center"
              style={{ backgroundColor: color }}
              onPress={() => Linking.openURL("tel:192")}
              activeOpacity={0.8}
            >
              <View className="flex-row items-center">
                <Ionicons name="call" size={22} color="#FFFFFF" />
                <Text className="text-white font-bold text-lg ml-2">
                  Ligar 192 (SAMU)
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Dica */}
        <View className="px-4 mt-4">
          <View className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <View className="flex-row items-start">
              <View className="bg-blue-100 rounded-full p-2 mr-3">
                <Ionicons name="information-circle" size={24} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-blue-800 font-bold text-base mb-1">
                  Dica
                </Text>
                <Text className="text-blue-700 text-sm leading-5">
                  Mantenha a calma e siga os passos na ordem. Sua tranquilidade
                  ajuda a vítima a se sentir mais segura.
                </Text>
              </View>
            </View>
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
              Voltar aos tópicos
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
