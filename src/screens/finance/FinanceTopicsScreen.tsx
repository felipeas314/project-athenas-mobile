import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const TOPICS = [
  {
    key: "mesada",
    icon: "cash",
    title: "Mesada Inteligente",
    subtitle: "Organize seu dinheiro",
    color: "#10B981",
    bgColor: "#D1FAE5",
    steps: [
      "Anote tudo que você ganha: mesada, presente de aniversário, dinheiro de trabalhos.",
      "Divida em 3 partes: uma para gastar agora, uma para guardar, uma para ajudar alguém.",
      'Antes de comprar algo, pergunte: "Eu realmente preciso disso ou só quero?"',
      "Tente guardar pelo menos um pouco toda semana, mesmo que seja R$5.",
      "Use um caderninho ou app para anotar o que entra e o que sai do seu dinheiro.",
    ],
  },
  {
    key: "poupar",
    icon: "wallet",
    title: "Aprendendo a Poupar",
    subtitle: "Guarde para o futuro",
    color: "#3B82F6",
    bgColor: "#DBEAFE",
    steps: [
      "Defina um objetivo: um videogame, celular, roupa ou viagem com amigos.",
      "Calcule quanto custa e divida pelo número de semanas até a data que você quer.",
      "Use um cofrinho ou peça aos pais para guardar numa conta poupança.",
      "Evite gastar com besteiras: aquele lanche todo dia vira muito dinheiro no fim do mês!",
      "Comemore quando atingir a meta - você merece por ter sido disciplinado!",
    ],
  },
  {
    key: "consumo",
    icon: "cart",
    title: "Consumo Consciente",
    subtitle: "Compre com sabedoria",
    color: "#F59E0B",
    bgColor: "#FEF3C7",
    steps: [
      "Propaganda quer te fazer comprar - não caia em tudo que você vê nas redes sociais.",
      "Antes de comprar, espere 3 dias. Se ainda quiser depois, pode ser que valha a pena.",
      "Compare preços em lojas diferentes antes de comprar.",
      'Cuidado com "promoções": nem sempre é realmente mais barato.',
      "Pense no planeta: comprar menos significa menos lixo e mais dinheiro no bolso.",
    ],
  },
  {
    key: "trabalho",
    icon: "briefcase",
    title: "Primeiros Ganhos",
    subtitle: "Comece a trabalhar",
    color: "#8B5CF6",
    bgColor: "#EDE9FE",
    steps: [
      "Você pode ganhar dinheiro ajudando vizinhos, vendendo coisas que faz, ou com trabalhos online.",
      "Jovem Aprendiz é uma ótima forma de começar a trabalhar a partir dos 14 anos.",
      "Nunca gaste tudo que ganha - sempre guarde uma parte para o futuro.",
      "Aproveite para aprender sobre responsabilidade e comprometimento.",
      "Equilibre trabalho e estudos - sua educação é o investimento mais importante!",
    ],
  },
  {
    key: "golpes",
    icon: "warning",
    title: "Cuidado com Golpes",
    subtitle: "Proteja seu dinheiro",
    color: "#EF4444",
    bgColor: "#FEE2E2",
    steps: [
      'Desconfie de promessas de dinheiro fácil ou "ficar rico rápido".',
      "Nunca passe senhas, dados do cartão ou informações pessoais para estranhos.",
      "Pirâmides financeiras são ilegais: se precisar recrutar pessoas para ganhar, é golpe!",
      "Jogos de azar e apostas online podem viciar e fazer você perder muito dinheiro.",
      "Na dúvida, sempre pergunte para seus pais ou responsáveis antes de fazer qualquer coisa.",
    ],
  },
  {
    key: "futuro",
    icon: "rocket",
    title: "Pensando no Futuro",
    subtitle: "Planeje sua vida",
    color: "#EC4899",
    bgColor: "#FCE7F3",
    steps: [
      "Estudar é o melhor investimento: quanto mais você aprende, mais oportunidades terá.",
      "Comece a pensar na profissão que você quer - pesquise quanto ganha e o que precisa estudar.",
      "Faculdade, curso técnico ou empreender? Todas são opções válidas!",
      "Quem começa a guardar dinheiro cedo, chega na vida adulta com mais tranquilidade.",
      "Sonhe grande, mas planeje com os pés no chão - cada pequeno passo conta!",
    ],
  },
];

export function FinanceTopicsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        {/* Header com gradiente */}
        <LinearGradient
          colors={["#10B981", "#059669"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}
        >
          <View className="flex-row items-center">
            <View className="bg-white/20 rounded-full p-3 mr-4">
              <Ionicons name="trending-up" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                Educação Financeira
              </Text>
              <Text className="text-white/80 text-base mt-1">
                Aprenda a cuidar do seu dinheiro
              </Text>
            </View>
          </View>

          {/* Dica rápida */}
          <View className="bg-white/20 rounded-2xl p-4 mt-4">
            <View className="flex-row items-center">
              <Ionicons name="bulb" size={24} color="#FFFFFF" />
              <Text className="text-white font-medium ml-3 flex-1">
                Regra dos 50-30-20: 50% necessidades, 30% desejos, 20% poupança
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de tópicos */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Escolha um tema
          </Text>

          {TOPICS.map((topic) => (
            <TouchableOpacity
              key={topic.key}
              className="bg-white rounded-2xl mb-3 overflow-hidden border border-gray-100"
              style={{ elevation: 2 }}
              onPress={() =>
                navigation.navigate("FinanceDetail" as never, {
                  title: topic.title,
                  subtitle: topic.subtitle,
                  steps: topic.steps,
                  color: topic.color,
                  icon: topic.icon,
                } as never)
              }
              activeOpacity={0.7}
            >
              <View className="flex-row items-center p-4">
                <View
                  className="w-14 h-14 rounded-xl items-center justify-center mr-4"
                  style={{ backgroundColor: topic.bgColor }}
                >
                  <Ionicons
                    name={topic.icon as any}
                    size={28}
                    color={topic.color}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-gray-900 text-lg font-bold">
                    {topic.title}
                  </Text>
                  <Text className="text-gray-500 text-sm mt-0.5">
                    {topic.subtitle}
                  </Text>
                </View>
                <View
                  className="w-10 h-10 rounded-full items-center justify-center"
                  style={{ backgroundColor: topic.bgColor }}
                >
                  <Ionicons name="chevron-forward" size={20} color={topic.color} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Seção de estatísticas */}
        <View className="px-4 mt-4">
          <View className="bg-emerald-50 rounded-2xl p-5 border border-emerald-200">
            <Text className="text-emerald-800 font-bold text-lg mb-3">
              Você sabia?
            </Text>
            <View className="flex-row">
              <View className="flex-1 items-center">
                <Text className="text-emerald-600 text-3xl font-bold">67%</Text>
                <Text className="text-emerald-700 text-xs text-center mt-1">
                  dos brasileiros não controlam o orçamento
                </Text>
              </View>
              <View className="w-px bg-emerald-200 mx-3" />
              <View className="flex-1 items-center">
                <Text className="text-emerald-600 text-3xl font-bold">R$50</Text>
                <Text className="text-emerald-700 text-xs text-center mt-1">
                  por semana vira R$2.600 no ano!
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Dica importante */}
        <View className="px-4 mt-4">
          <View className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
            <View className="flex-row items-start">
              <View className="bg-blue-100 rounded-full p-2 mr-3">
                <Ionicons name="school" size={24} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text className="text-blue-800 font-bold text-base mb-1">
                  Comece cedo!
                </Text>
                <Text className="text-blue-700 text-sm leading-5">
                  Quanto mais cedo você aprende sobre finanças, mais preparado
                  estará para a vida adulta. Cada real guardado hoje vale muito
                  mais no futuro!
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
