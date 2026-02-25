import React, { useMemo } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useAuthStore } from "../../store/authStore";
import { useUserStats } from "../../hooks/useUserStats";

const MOTIVATIONAL_QUOTES = [
  { text: "O sucesso e a soma de pequenos esforcos repetidos dia apos dia.", author: "Robert Collier" },
  { text: "Acredite em voce mesmo e tudo sera possivel.", author: "Desconhecido" },
  { text: "A educacao e a arma mais poderosa para mudar o mundo.", author: "Nelson Mandela" },
  { text: "Nao espere por uma oportunidade, crie uma.", author: "George Bernard Shaw" },
  { text: "O conhecimento e o unico bem que ninguem pode tirar de voce.", author: "Proverbio" },
  { text: "Cada dia e uma nova chance de aprender algo novo.", author: "Desconhecido" },
  { text: "A persistencia e o caminho do exito.", author: "Charles Chaplin" },
  { text: "Voce e capaz de muito mais do que imagina.", author: "Desconhecido" },
];

function getGreeting(): { text: string; icon: string } {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return { text: "Bom dia", icon: "sunny" };
  } else if (hour >= 12 && hour < 18) {
    return { text: "Boa tarde", icon: "partly-sunny" };
  } else {
    return { text: "Boa noite", icon: "moon" };
  }
}

function getDailyQuote() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)
  );
  return MOTIVATIONAL_QUOTES[dayOfYear % MOTIVATIONAL_QUOTES.length];
}

function getFirstName(email: string | undefined): string {
  if (!email) return "Estudante";
  const name = email.split("@")[0];
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  return formattedName.split(/[._-]/)[0];
}

function getInitials(email: string | undefined): string {
  if (!email) return "E";
  const name = email.split("@")[0];
  return name.charAt(0).toUpperCase();
}

// Menu principal
const QUICK_ACTIONS = [
  { key: "quiz", icon: "trophy", label: "Quiz", route: "QuizCategory", colors: ["#F59E0B", "#D97706"] as const },
  { key: "revisao", icon: "refresh-circle", label: "Revisao", route: "ReviewCategory", colors: ["#3B82F6", "#2563EB"] as const },
  { key: "assistant", icon: "school", label: "Professor IA", route: "TeacherAssistant", colors: ["#8B5CF6", "#7C3AED"] as const },
  { key: "plano", icon: "calendar", label: "Plano de Estudos", route: "StudyPlanView", colors: ["#EC4899", "#DB2777"] as const },
];

// Ferramentas
const TOOLS = [
  { key: "questoes", icon: "help-circle", label: "Questoes", route: "QuestionCategories", color: "#10B981", bgColor: "#D1FAE5" },
  { key: "financas", icon: "wallet", label: "Financas", route: "FinanceTopics", color: "#06B6D4", bgColor: "#CFFAFE" },
  { key: "socorros", icon: "medkit", label: "Socorros", route: "FirstAidTopics", color: "#EF4444", bgColor: "#FEE2E2" },
  { key: "material", icon: "book", label: "Material", route: "MaterialScreen", color: "#F97316", bgColor: "#FFEDD5" },
];

// Dicas de Estudo
const DAILY_TIPS = [
  { icon: "bulb", text: "Estruture sua redacao em introducao, desenvolvimento e conclusao.", color: "#F59E0B", bgColor: "#FEF3C7" },
  { icon: "heart", text: "Durma pelo menos 7h por noite para manter a mente ativa.", color: "#EF4444", bgColor: "#FEE2E2" },
  { icon: "water", text: "Beba agua regularmente - hidratacao melhora a concentracao.", color: "#3B82F6", bgColor: "#DBEAFE" },
  { icon: "fitness", text: "Faca pausas de 5 min a cada 25 min de estudo (Pomodoro).", color: "#10B981", bgColor: "#D1FAE5" },
  { icon: "happy", text: "Celebre pequenas conquistas para manter a motivacao.", color: "#8B5CF6", bgColor: "#EDE9FE" },
];

// Dicas de Redação
const ESSAY_TIPS = [
  { title: "Introducao", text: "Contextualize o tema e apresente sua tese de forma clara e objetiva.", icon: "flag" },
  { title: "Desenvolvimento", text: "Use conectivos para ligar ideias e apresente argumentos com exemplos concretos.", icon: "git-branch" },
  { title: "Conclusao", text: "Retome a tese e proponha uma intervencao respeitando os direitos humanos.", icon: "checkmark-done" },
  { title: "Coesao", text: "Utilize conectivos como 'portanto', 'alem disso', 'por outro lado' entre paragrafos.", icon: "link" },
  { title: "Repertorio", text: "Cite filosofos, dados estatisticos ou fatos historicos para enriquecer seu texto.", icon: "library" },
  { title: "Proposta", text: "Na conclusao, indique agente, acao, modo, efeito e detalhamento.", icon: "bulb" },
  { title: "Competencia 1", text: "Evite erros de ortografia, acentuacao e concordancia verbal/nominal.", icon: "create" },
];

export function HomeScreen() {
  const navigation = useNavigation<any>();
  const user = useAuthStore((s) => s.user);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const { data: stats, isLoading: statsLoading } = useUserStats();

  const greeting = useMemo(() => getGreeting(), []);
  const dailyQuote = useMemo(() => getDailyQuote(), []);
  const firstName = useMemo(() => getFirstName(user?.email), [user?.email]);
  const initials = useMemo(() => getInitials(user?.email), [user?.email]);

  const dailyTip = useMemo(() => {
    const dayOfWeek = new Date().getDay();
    return DAILY_TIPS[dayOfWeek % DAILY_TIPS.length];
  }, []);

  const essayTip = useMemo(() => {
    const dayOfWeek = new Date().getDay();
    return ESSAY_TIPS[dayOfWeek % ESSAY_TIPS.length];
  }, []);

  function handleLogout() {
    Alert.alert(
      "Sair da conta",
      "Tem certeza que deseja sair?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair",
          style: "destructive",
          onPress: () => {
            clearAuth();
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: "SignIn" }],
              })
            );
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* ─── HEADER ─────────────────────────────── */}
        <View className="px-5 pt-4 pb-3">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <LinearGradient
                colors={["#3B82F6", "#8B5CF6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" }}
              >
                <Text className="text-white text-xl font-bold">{initials}</Text>
              </LinearGradient>

              <View className="ml-4 flex-1">
                <View className="flex-row items-center">
                  <Ionicons name={greeting.icon as any} size={18} color="#F59E0B" />
                  <Text className="text-gray-500 text-base ml-1">{greeting.text}</Text>
                </View>
                <Text className="text-gray-900 text-2xl font-bold" numberOfLines={1}>
                  {firstName}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleLogout}
              className="w-11 h-11 bg-white rounded-full items-center justify-center border border-gray-200"
              activeOpacity={0.7}
            >
              <Ionicons name="log-out-outline" size={22} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* ─── STATS CARDS ─────────────────────────────── */}
        {stats && (
          <View className="px-5 mt-2">
            <View className="flex-row">
              {/* Streak Card */}
              <LinearGradient
                colors={["#F59E0B", "#D97706"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ flex: 1, marginRight: 8, borderRadius: 20, padding: 16 }}
              >
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-white/80 text-sm font-medium">Sequencia</Text>
                    <View className="flex-row items-baseline mt-1">
                      <Text className="text-white text-4xl font-bold">{stats.streak}</Text>
                      <Text className="text-white/80 text-base ml-1">dias</Text>
                    </View>
                  </View>
                  <View className="bg-white/20 rounded-full p-3">
                    <Ionicons name="flame" size={28} color="#FFFFFF" />
                  </View>
                </View>
              </LinearGradient>

              {/* Accuracy Card */}
              <View className="flex-1 ml-2 bg-white rounded-2xl p-4 border border-gray-200">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-gray-500 text-sm font-medium">Taxa de acerto</Text>
                    <View className="flex-row items-baseline mt-1">
                      <Text className="text-gray-900 text-4xl font-bold">{stats.accuracyRate}</Text>
                      <Text className="text-gray-500 text-base ml-1">%</Text>
                    </View>
                  </View>
                  <View className="bg-green-100 rounded-full p-3">
                    <Ionicons name="checkmark-circle" size={28} color="#10B981" />
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* ─── FRASE MOTIVACIONAL ─────────────────────────────── */}
        <View className="px-5 mt-5">
          <LinearGradient
            colors={["#1E40AF", "#3B82F6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 20, padding: 20 }}
          >
            <View className="flex-row items-start">
              <Text className="text-3xl mr-3">✨</Text>
              <View className="flex-1">
                <Text className="text-white text-base leading-6 font-medium">
                  "{dailyQuote.text}"
                </Text>
                <Text className="text-blue-200 text-sm mt-3">
                  — {dailyQuote.author}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* ─── ACOES RAPIDAS ─────────────────────────────── */}
        <View className="px-5 mt-6">
          <Text className="text-gray-900 text-xl font-bold mb-4">
            Comece a estudar
          </Text>

          <View className="flex-row flex-wrap justify-between">
            {QUICK_ACTIONS.map((item, index) => (
              <TouchableOpacity
                key={item.key}
                style={{ width: "48%", marginBottom: 12 }}
                onPress={() => navigation.navigate(item.route as never)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={item.colors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{ borderRadius: 20, padding: 16, height: 110 }}
                >
                  <View className="flex-1 justify-between">
                    <View className="bg-white/25 w-12 h-12 rounded-2xl items-center justify-center">
                      <Ionicons name={item.icon as any} size={26} color="#FFFFFF" />
                    </View>
                    <Text className="text-white font-bold text-lg">{item.label}</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ─── ESTATISTICAS ─────────────────────────────── */}
        <View className="px-5 mt-4">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-gray-900 text-xl font-bold">
              Seu progresso
            </Text>
            {stats?.lastQuiz && (
              <View className="bg-amber-100 rounded-full px-3 py-1.5">
                <Text className="text-amber-700 text-sm font-semibold">
                  Ultimo: {stats.lastQuiz.percentage}%
                </Text>
              </View>
            )}
          </View>

          {statsLoading ? (
            <View className="bg-white rounded-2xl p-8 items-center border border-gray-200">
              <ActivityIndicator size="small" color="#3B82F6" />
            </View>
          ) : stats ? (
            <View className="bg-white rounded-2xl p-5 border border-gray-200">
              <View className="flex-row">
                <View className="flex-1 items-center py-2">
                  <View className="bg-blue-100 rounded-full p-3 mb-2">
                    <Ionicons name="today" size={24} color="#3B82F6" />
                  </View>
                  <Text className="text-gray-900 text-3xl font-bold">
                    {stats.answeredToday}
                  </Text>
                  <Text className="text-gray-500 text-sm mt-1">Hoje</Text>
                </View>

                <View className="w-px bg-gray-200 mx-4" />

                <View className="flex-1 items-center py-2">
                  <View className="bg-purple-100 rounded-full p-3 mb-2">
                    <Ionicons name="library" size={24} color="#8B5CF6" />
                  </View>
                  <Text className="text-gray-900 text-3xl font-bold">
                    {stats.totalAnswered}
                  </Text>
                  <Text className="text-gray-500 text-sm mt-1">Total</Text>
                </View>

                <View className="w-px bg-gray-200 mx-4" />

                <View className="flex-1 items-center py-2">
                  <View className="bg-amber-100 rounded-full p-3 mb-2">
                    <Ionicons name="flame" size={24} color="#F59E0B" />
                  </View>
                  <Text className="text-gray-900 text-3xl font-bold">
                    {stats.streak}
                  </Text>
                  <Text className="text-gray-500 text-sm mt-1">Dias</Text>
                </View>
              </View>
            </View>
          ) : (
            <View className="bg-white rounded-2xl p-6 items-center border border-gray-200">
              <View className="bg-blue-100 rounded-full p-4 mb-3">
                <Ionicons name="rocket" size={36} color="#3B82F6" />
              </View>
              <Text className="text-gray-900 font-bold text-lg text-center">
                Comece a estudar!
              </Text>
              <Text className="text-gray-500 text-base text-center mt-1">
                Responda questoes para ver seu progresso
              </Text>
            </View>
          )}
        </View>

        {/* ─── FERRAMENTAS ─────────────────────────────── */}
        <View className="px-5 mt-6">
          <Text className="text-gray-900 text-xl font-bold mb-4">
            Ferramentas
          </Text>

          <View className="flex-row justify-between">
            {TOOLS.map((item) => (
              <TouchableOpacity
                key={item.key}
                style={{ width: "23%" }}
                onPress={() => navigation.navigate(item.route as never)}
                activeOpacity={0.7}
              >
                <View className="bg-white rounded-2xl p-3 items-center border border-gray-200">
                  <View
                    className="w-12 h-12 rounded-xl items-center justify-center mb-2"
                    style={{ backgroundColor: item.bgColor }}
                  >
                    <Ionicons name={item.icon as any} size={24} color={item.color} />
                  </View>
                  <Text className="text-gray-700 text-xs font-semibold text-center" numberOfLines={1}>
                    {item.label}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ─── DICA DE REDAÇÃO ─────────────────────────────── */}
        <View className="px-5 mt-6">
          <Text className="text-gray-900 text-xl font-bold mb-4">
            Dica de Redacao
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate("Essay" as never)}
          >
            <LinearGradient
              colors={["#7C3AED", "#A855F7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 20, padding: 20 }}
            >
              <View className="flex-row items-start">
                <View className="bg-white/20 rounded-full p-3 mr-4">
                  <Ionicons name={essayTip.icon as any} size={28} color="#FFFFFF" />
                </View>
                <View className="flex-1">
                  <Text className="text-white/80 text-sm font-medium mb-1">
                    {essayTip.title}
                  </Text>
                  <Text className="text-white text-base leading-6 font-medium">
                    {essayTip.text}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center justify-end mt-4">
                <Text className="text-white/80 text-sm font-medium mr-2">
                  Ir para Redacao
                </Text>
                <Ionicons name="arrow-forward" size={18} color="rgba(255,255,255,0.8)" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* ─── DICA DO DIA ─────────────────────────────── */}
        <View className="px-5 mt-6">
          <View className="bg-white rounded-2xl p-5 border border-gray-200">
            <View className="flex-row items-center mb-3">
              <View
                className="w-10 h-10 rounded-full items-center justify-center mr-3"
                style={{ backgroundColor: dailyTip.bgColor }}
              >
                <Ionicons name={dailyTip.icon as any} size={22} color={dailyTip.color} />
              </View>
              <Text className="text-gray-900 font-bold text-lg">Dica do dia</Text>
            </View>
            <Text className="text-gray-600 text-base leading-6">
              {dailyTip.text}
            </Text>
          </View>
        </View>

        {/* ─── EM BREVE ─────────────────────────────── */}
        <View className="px-5 mt-6">
          <Text className="text-gray-900 text-xl font-bold mb-4">
            Em breve
          </Text>

          <View className="flex-row">
            <TouchableOpacity
              className="flex-1 mr-2 bg-gray-100 rounded-2xl p-5 items-center"
              onPress={() => Alert.alert("Em breve", "Esta funcionalidade estara disponivel em breve!")}
              activeOpacity={0.7}
            >
              <View className="bg-gray-200 rounded-full p-4 mb-3">
                <Ionicons name="videocam" size={28} color="#9CA3AF" />
              </View>
              <Text className="text-gray-500 font-bold text-base">Lives</Text>
              <View className="bg-amber-100 rounded-full px-3 py-1 mt-2">
                <Text className="text-amber-600 text-sm font-semibold">Em breve</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 ml-2 bg-gray-100 rounded-2xl p-5 items-center"
              onPress={() => Alert.alert("Em breve", "Esta funcionalidade estara disponivel em breve!")}
              activeOpacity={0.7}
            >
              <View className="bg-gray-200 rounded-full p-4 mb-3">
                <Ionicons name="document-text" size={28} color="#9CA3AF" />
              </View>
              <Text className="text-gray-500 font-bold text-base">Simulados</Text>
              <View className="bg-amber-100 rounded-full px-3 py-1 mt-2">
                <Text className="text-amber-600 text-sm font-semibold">Em breve</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
