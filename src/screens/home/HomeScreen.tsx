// src/screens/HomeScreen.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const MENU_ITEMS = [
  {
    key: "quiz",
    icon: "help-circle-outline",
    label: "Quiz",
    route: "QuizScreen",
  },
  {
    key: "revisao",
    icon: "book-outline",
    label: "Revisão",
    route: "RevisaoScreen",
  },
  {
    key: "assistant",
    icon: "people-circle-outline",
    label: "Professor Assistente",
    route: "TeacherAssistant",
  },
];

const EXTRA_ITEMS = [
  {
    key: "questoes",
    icon: "create-outline",
    label: "Questões",
    route: "QuestionCategories",
  },
  {
    key: "financas",
    icon: "wallet-outline",
    label: "Finanças",
    route: "FinancasScreen",
  },
  {
    key: "socorros",
    icon: "medkit-outline",
    label: "Socorros",
    route: "FirstAidTopics",
  },
];

const TIPS_ESSAY = [
  "Estruture sua redação em introdução, desenvolvimento e conclusão.",
  "Use conectivos para ligar as ideias e manter o texto fluido.",
  "Revise gramática e ortografia antes de enviar.",
];

// DICAS DE SAÚDE FÍSICA E MENTAL
const TIPS_HEALTH = [
  "Durma pelo menos 7h por noite para manter a mente ativa.",
  "Separe 10 minutos por dia para alongamento ou respiração profunda.",
  "Alimente-se bem: frutas, vegetais e hidratação fazem diferença nos estudos.",
];

export function HomeScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingTop: 32,
        paddingBottom: 24,
      }}
    >

      {/* ─── MENU PRINCIPAL ─────────────────────────────── */}
      <View className="flex-row justify-evenly mb-10">
        {MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.key}
            className="flex-1 mx-2 aspect-square bg-white rounded-2xl items-center justify-center shadow-sm"
            onPress={() => navigation.navigate(item.route as never)}
          >
            <Ionicons name={item.icon} size={36} color="#1E40AF" />
            <Text className="mt-3 text-center text-base font-semibold text-text">
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ─── DICAS DE REDAÇÃO ───────────────────────────────────────────────── */}
      <View className="mb-10 px-2">
        <Text className="text-2xl font-bold text-primary mb-6">
          💡 DICAS PARA UMA BOA REDAÇÃO
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 24 }}
        >
          {TIPS_ESSAY.map((tip, idx) => (
            <View
              key={idx}
              className="bg-white rounded-2xl p-6 m-2 shadow-sm"
              style={{ width: width * 0.8 }}
            >
              <Text className="text-base text-text leading-relaxed">{tip}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* ─── MENU INFERIOR ──────────────────────────────── */}
      <View className="flex-row justify-evenly mb-6">
        {EXTRA_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.key}
            className="flex-1 mx-2 aspect-square bg-white rounded-2xl items-center justify-center shadow-sm"
            onPress={() => navigation.navigate(item.route as never)}
          >
            <Ionicons name={item.icon} size={36} color="#1E40AF" />
            <Text className="mt-3 text-center text-base font-semibold text-text">
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ─── CUIDANDO DE VOCÊ ─────────────────────────────────────────────── */}
      <View className="mb-10 px-2">
        <Text className="text-2xl font-bold text-green-700 mb-6">
          💚 CUIDANDO DE VOCÊ
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 24 }}
        >
          {TIPS_HEALTH.map((tip, idx) => (
            <View
              key={idx}
              className="bg-white rounded-2xl p-6 m-2 shadow-sm"
              style={{ width: width * 0.8 }}
            >
              <Text className="text-base text-text leading-relaxed">{tip}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* ─── MENU INFERIOR (Lives + Agendar Simulado) ─────────────────────── */}
      <View className="flex-row justify-between px-2">
        <TouchableOpacity
          className="flex-1 mx-2 aspect-square bg-white rounded-2xl items-center justify-center shadow-sm"
          onPress={() => navigation.navigate("LivesScreen" as never)}
        >
          <Ionicons name="play-circle-outline" size={36} color="#1E40AF" />
          <Text className="mt-3 text-center text-base font-semibold text-text">
            Lives
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 mx-2 aspect-square bg-white rounded-2xl items-center justify-center shadow-sm"
          onPress={() => navigation.navigate("SimuladoScreen" as never)}
        >
          <Ionicons name="calendar-outline" size={36} color="#1E40AF" />
          <Text className="mt-3 text-center text-base font-semibold text-text">
            Agendar Simulado
          </Text>
        </TouchableOpacity>
      </View>

        {/* ─── MENU INFERIOR (Material Didático + Cronograma) ─────────────────────── */}
<View className="flex-row justify-between mt-6 px-2">
  <TouchableOpacity
    className="flex-1 mx-2 aspect-square bg-white rounded-2xl items-center justify-center shadow-sm"
    onPress={() => navigation.navigate("MaterialScreen" as never)}
  >
    <Ionicons name="document-text-outline" size={36} color="#1E40AF" />
    <Text className="mt-3 text-center text-base font-semibold text-text">
      Material Didático
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    className="flex-1 mx-2 aspect-square bg-white rounded-2xl items-center justify-center shadow-sm"
    onPress={() => navigation.navigate("ScheduleScreen" as never)}
  >
    <Ionicons name="time-outline" size={36} color="#1E40AF" />
    <Text className="mt-3 text-center text-base font-semibold text-text">
      Plano de Estudo
    </Text>
  </TouchableOpacity>
</View>




    </ScrollView>
  );
}
