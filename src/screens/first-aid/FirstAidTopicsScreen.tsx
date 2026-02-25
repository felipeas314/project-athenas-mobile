import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";

const TOPICS = [
  {
    key: "engasgo",
    icon: "restaurant",
    title: "Engasgo",
    subtitle: "Manobra de Heimlich",
    color: "#EF4444",
    bgColor: "#FEE2E2",
    steps: [
      'Pergunte: "Você está engasgado?" - se a pessoa não conseguir responder, é grave.',
      "Se conseguir tossir, incentive a continuar tossindo para expelir o objeto.",
      "Se não conseguir tossir ou falar, fique atrás da pessoa e aplique 5 golpes firmes nas costas, entre as omoplatas.",
      "Se não funcionar, faça a manobra de Heimlich: abrace por trás, punho fechado acima do umbigo, puxe para dentro e para cima.",
      "Repita até o objeto sair ou a pessoa desmaiar. Se desmaiar, ligue 192 (SAMU) e inicie RCP.",
    ],
  },
  {
    key: "queimaduras",
    icon: "flame",
    title: "Queimaduras",
    subtitle: "Tratamento imediato",
    color: "#F97316",
    bgColor: "#FFEDD5",
    steps: [
      "Afaste a pessoa da fonte de calor imediatamente.",
      "Coloque a área queimada sob água corrente fria (não gelada!) por pelo menos 10 minutos.",
      "NUNCA use pasta de dente, manteiga, clara de ovo ou qualquer produto caseiro.",
      "Não estoure bolhas - elas protegem a pele.",
      "Cubra com pano limpo e úmido. Se for maior que a palma da mão, procure atendimento médico.",
    ],
  },
  {
    key: "desmaio",
    icon: "body",
    title: "Desmaio",
    subtitle: "Posição de recuperação",
    color: "#8B5CF6",
    bgColor: "#EDE9FE",
    steps: [
      "Ajude a pessoa a se deitar de costas em local seguro.",
      "Eleve as pernas cerca de 30cm (pode usar mochila ou casaco).",
      "Afrouxe roupas apertadas: cinto, gravata, botões.",
      "Ventile o ambiente e afaste curiosos para dar espaço.",
      "Se não acordar em 1 minuto, coloque de lado (posição de recuperação) e ligue 192.",
    ],
  },
  {
    key: "cortes",
    icon: "bandage",
    title: "Cortes",
    subtitle: "Controle de sangramento",
    color: "#EC4899",
    bgColor: "#FCE7F3",
    steps: [
      "Lave bem as mãos antes de tocar no ferimento (se possível, use luvas).",
      "Lave o corte com água limpa para remover sujeira.",
      "Pressione o local com pano limpo por 5-10 minutos até parar de sangrar.",
      "Não tire o pano se o sangue atravessar - coloque outro por cima.",
      "Depois que parar, cubra com curativo. Se for profundo ou não parar de sangrar, vá ao hospital.",
    ],
  },
  {
    key: "fraturas",
    icon: "fitness",
    title: "Fraturas",
    subtitle: "Imobilização",
    color: "#3B82F6",
    bgColor: "#DBEAFE",
    steps: [
      "Não tente colocar o osso no lugar - você pode piorar a lesão!",
      "Imobilize a área na posição em que está, usando tala improvisada (revista, papelão, guarda-chuva).",
      "Coloque gelo envolto em pano por 15 minutos para reduzir inchaço.",
      "Mantenha o membro elevado se possível.",
      "Não deixe a pessoa andar se suspeitar de fratura na perna. Ligue 192 ou leve ao hospital.",
    ],
  },
  {
    key: "convulsao",
    icon: "pulse",
    title: "Convulsões",
    subtitle: "O que fazer e não fazer",
    color: "#6366F1",
    bgColor: "#E0E7FF",
    steps: [
      "Mantenha a calma - a maioria das convulsões para sozinha em 2-3 minutos.",
      "Afaste objetos perigosos (cadeiras, mesas) para a pessoa não se machucar.",
      "NUNCA coloque nada na boca - a pessoa NÃO vai engolir a língua.",
      "Não segure a pessoa nem tente impedir os movimentos.",
      "Quando parar, coloque de lado (posição de recuperação). Se durar mais de 5 minutos, ligue 192.",
    ],
  },
  {
    key: "afogamento",
    icon: "water",
    title: "Afogamento",
    subtitle: "Resgate e RCP",
    color: "#0EA5E9",
    bgColor: "#E0F2FE",
    steps: [
      "NUNCA entre na água para salvar alguém se você não souber nadar bem!",
      "Jogue algo que flutue: boia, garrafa PET fechada, isopor.",
      "Se a pessoa estiver inconsciente fora da água, verifique se respira.",
      "Se não respirar, ligue 192 e inicie RCP (30 compressões no peito, 2 respirações).",
      "Mesmo que pareça bem depois, leve ao hospital - pode haver água nos pulmões.",
    ],
  },
  {
    key: "choque",
    icon: "flash",
    title: "Choque Elétrico",
    subtitle: "Segurança primeiro",
    color: "#FBBF24",
    bgColor: "#FEF3C7",
    steps: [
      "NUNCA toque na pessoa se ela ainda estiver em contato com a fonte elétrica!",
      "Desligue a energia no disjuntor ou quadro de luz.",
      "Se não conseguir desligar, use material isolante (madeira seca, borracha) para afastar a pessoa.",
      "Verifique se a pessoa está respirando. Se não, inicie RCP.",
      "Mesmo choques pequenos podem causar problemas no coração - sempre procure atendimento médico.",
    ],
  },
  {
    key: "picadas",
    icon: "bug",
    title: "Picadas",
    subtitle: "Insetos e animais",
    color: "#84CC16",
    bgColor: "#ECFCCB",
    steps: [
      "Lave o local com água e sabão.",
      "Para abelhas: raspe o ferrão com cartão (não aperte com pinça).",
      "Aplique gelo envolto em pano por 10 minutos para reduzir dor e inchaço.",
      "Se houver reação alérgica (dificuldade para respirar, inchaço no rosto), ligue 192 IMEDIATAMENTE.",
      "Em caso de cobra ou aranha: não faça torniquete, não corte, não chupe. Leve ao hospital e tente descrever o animal.",
    ],
  },
  {
    key: "insolacao",
    icon: "sunny",
    title: "Insolação",
    subtitle: "Excesso de calor",
    color: "#F59E0B",
    bgColor: "#FEF3C7",
    steps: [
      "Leve a pessoa para um lugar fresco e com sombra.",
      "Deite-a com as pernas elevadas.",
      "Remova roupas em excesso e refresque com panos úmidos no rosto, pescoço e axilas.",
      "Dê água em pequenos goles (se estiver consciente).",
      "Se a pessoa estiver confusa, vomitando ou desmaiar, ligue 192 - pode ser grave!",
    ],
  },
  {
    key: "intoxicacao",
    icon: "skull",
    title: "Intoxicação",
    subtitle: "Envenenamento",
    color: "#7C3AED",
    bgColor: "#EDE9FE",
    steps: [
      "Identifique o que a pessoa ingeriu (remédio, produto de limpeza, alimento).",
      "NÃO provoque vômito - alguns produtos causam mais dano ao voltar.",
      "Ligue para o CIATOX: 0800-722-6001 (Centro de Informação Toxicológica).",
      "Se a pessoa estiver inconsciente, coloque de lado para não engasgar.",
      "Leve a embalagem do produto ao hospital - ajuda no tratamento.",
    ],
  },
  {
    key: "parada",
    icon: "heart",
    title: "Parada Cardíaca",
    subtitle: "RCP - Ressuscitação",
    color: "#DC2626",
    bgColor: "#FEE2E2",
    steps: [
      "Verifique se a pessoa responde: chame alto e balance os ombros.",
      "Se não responder e não respirar normalmente, ligue 192 e peça um DEA se disponível.",
      "Coloque a pessoa de costas em superfície firme.",
      "Inicie compressões: mãos sobrepostas no centro do peito, comprima forte e rápido (100-120x por minuto).",
      "Não pare até o SAMU chegar ou a pessoa reagir. Reveze com alguém a cada 2 minutos se possível.",
    ],
  },
  {
    key: "sangramento_nariz",
    icon: "water",
    title: "Sangramento Nasal",
    subtitle: "Epistaxe",
    color: "#14B8A6",
    bgColor: "#CCFBF1",
    steps: [
      "Sente a pessoa com a cabeça levemente inclinada PARA FRENTE (não para trás!).",
      "Aperte as narinas (parte mole do nariz) com os dedos por 10 minutos sem soltar.",
      "Respire pela boca durante esse tempo.",
      "Coloque compressa fria na testa ou nuca para ajudar.",
      "Se não parar em 20 minutos ou acontecer com frequência, procure um médico.",
    ],
  },
];

export function FirstAidTopicsScreen() {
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
          colors={["#EF4444", "#DC2626"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 }}
        >
          <View className="flex-row items-center">
            <View className="bg-white/20 rounded-full p-3 mr-4">
              <Ionicons name="medkit" size={32} color="#FFFFFF" />
            </View>
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                Primeiros Socorros
              </Text>
              <Text className="text-white/80 text-base mt-1">
                Aprenda a salvar vidas em emergências
              </Text>
            </View>
          </View>

          {/* Número de emergência */}
          <View className="bg-white/20 rounded-2xl p-4 mt-4">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/80 text-sm">Emergência</Text>
                <Text className="text-white text-2xl font-bold">SAMU 192</Text>
              </View>
              <TouchableOpacity className="bg-white rounded-full px-5 py-2.5">
                <Text className="text-red-600 font-bold text-base">Ligar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* Lista de tópicos */}
        <View className="px-4 mt-5">
          <Text className="text-gray-900 text-lg font-bold mb-4">
            Selecione uma emergência
          </Text>

          {TOPICS.map((topic, index) => (
            <TouchableOpacity
              key={topic.key}
              className="bg-white rounded-2xl mb-3 overflow-hidden border border-gray-100"
              style={{ elevation: 2 }}
              onPress={() =>
                navigation.navigate("FirstAidDetail" as never, {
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

        {/* Dica importante */}
        <View className="px-4 mt-4">
          <View className="bg-amber-50 rounded-2xl p-5 border border-amber-200">
            <View className="flex-row items-start">
              <View className="bg-amber-100 rounded-full p-2 mr-3">
                <Ionicons name="warning" size={24} color="#F59E0B" />
              </View>
              <View className="flex-1">
                <Text className="text-amber-800 font-bold text-base mb-1">
                  Importante
                </Text>
                <Text className="text-amber-700 text-sm leading-5">
                  Estas informações são educativas e não substituem atendimento
                  médico profissional. Em caso de emergência, sempre ligue 192.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
