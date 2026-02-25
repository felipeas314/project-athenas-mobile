import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Markdown from "react-native-markdown-display";

type RouteParams = {
  photoUri: string;
  solutionText: string;
};

export function QuestionSolutionResultScreen() {
  const { photoUri, solutionText } = useRoute().params as RouteParams;
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();

  const markdownStyles = {
    body: {
      color: "#374151",
      fontSize: 16,
      lineHeight: 26,
    },
    heading1: {
      color: "#1E40AF",
      fontSize: 22,
      fontWeight: "bold" as const,
      marginTop: 16,
      marginBottom: 8,
    },
    heading2: {
      color: "#1E40AF",
      fontSize: 18,
      fontWeight: "bold" as const,
      marginTop: 14,
      marginBottom: 6,
    },
    heading3: {
      color: "#374151",
      fontSize: 16,
      fontWeight: "bold" as const,
      marginTop: 12,
      marginBottom: 4,
    },
    strong: {
      color: "#1E40AF",
      fontWeight: "bold" as const,
    },
    bullet_list: {
      marginLeft: 8,
    },
    ordered_list: {
      marginLeft: 8,
    },
    list_item: {
      marginBottom: 4,
    },
    code_inline: {
      backgroundColor: "#F3F4F6",
      padding: 4,
      borderRadius: 4,
      fontFamily: "monospace",
    },
    code_block: {
      backgroundColor: "#F3F4F6",
      padding: 12,
      borderRadius: 8,
      fontFamily: "monospace",
    },
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      {/* Header com gradiente */}
      <LinearGradient
        colors={["#22C55E", "#16A34A"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="bg-white/20 rounded-full p-2"
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View className="bg-white/20 rounded-full px-4 py-2">
            <Text className="text-white font-bold">Resolvido</Text>
          </View>
        </View>

        <View className="flex-row items-center">
          <View className="bg-white/20 rounded-full p-3 mr-4">
            <Ionicons name="checkmark-circle" size={32} color="#FFFFFF" />
          </View>
          <View className="flex-1">
            <Text className="text-white text-2xl font-bold">
              Questão Resolvida!
            </Text>
            <Text className="text-white/80 text-base mt-1">
              Veja a solução detalhada abaixo
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Foto da questão */}
        <View className="px-4 -mt-4">
          <View className="bg-white rounded-2xl p-4 border border-gray-100 mb-4">
            <View className="flex-row items-center mb-3">
              <View className="bg-gray-100 rounded-full p-2 mr-2">
                <Ionicons name="image" size={16} color="#6B7280" />
              </View>
              <Text className="text-gray-500 text-sm font-medium uppercase">
                Foto da Questão
              </Text>
            </View>
            <Image
              source={{ uri: photoUri }}
              style={{
                width: width - 56,
                height: 180,
                borderRadius: 12,
              }}
              resizeMode="cover"
            />
          </View>

          {/* Solução */}
          <View className="bg-white rounded-2xl p-5 border border-gray-100 mb-4">
            <View className="flex-row items-center mb-4">
              <View className="bg-blue-100 rounded-full p-2 mr-3">
                <Ionicons name="school" size={20} color="#3B82F6" />
              </View>
              <Text className="text-gray-800 font-bold text-base">
                Solução Explicada
              </Text>
            </View>
            <View className="bg-gray-50 rounded-xl p-4">
              <Markdown style={markdownStyles}>{solutionText}</Markdown>
            </View>
          </View>

          {/* Botão */}
          <TouchableOpacity
            className="bg-blue-500 rounded-2xl py-4 flex-row items-center justify-center"
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Ionicons name="camera" size={22} color="#FFFFFF" />
            <Text className="text-white font-bold text-base ml-2">
              Resolver Outra Questão
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-white rounded-2xl py-4 mt-3 flex-row items-center justify-center border border-gray-200"
            onPress={() => navigation.navigate("Home")}
            activeOpacity={0.8}
          >
            <Ionicons name="home" size={22} color="#3B82F6" />
            <Text className="text-blue-600 font-bold text-base ml-2">
              Voltar ao Início
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
