import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useAssistantQuestion } from "../../hooks/useAssistantTeacher";

const EXAMPLE_QUESTIONS = [
  "Como resolver equações de segundo grau?",
  "Explique a lei da gravitação universal",
  "O que são funções orgânicas?",
  "Como usar argumentos de autoridade em redações?",
];

export function TeacherAssistantScreen() {
  const navigation = useNavigation();
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [hasAsked, setHasAsked] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const mutation = useAssistantQuestion(
    (data) => {
      setResponse(data);
      setHasAsked(true);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    },
    () =>
      Alert.alert("Erro", "Não foi possível enviar sua dúvida. Tente novamente.")
  );

  function handleSend() {
    if (!question.trim()) {
      return Alert.alert("Atenção", "Digite sua dúvida antes de enviar.");
    }

    Keyboard.dismiss();
    setResponse("");
    mutation.mutate(question);
  }

  function handleExamplePress(example: string) {
    setQuestion(example);
  }

  function handleNewQuestion() {
    setQuestion("");
    setResponse("");
    setHasAsked(false);
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {/* Header com gradiente */}
          <LinearGradient
            colors={["#8B5CF6", "#7C3AED"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 }}
          >
            <View className="flex-row items-center justify-between mb-4">
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="bg-white/20 rounded-full p-2"
              >
                <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <View className="flex-row items-center bg-white/20 rounded-full px-4 py-2">
                <View className="w-2 h-2 rounded-full bg-green-400 mr-2" />
                <Text className="text-white text-sm font-medium">Online</Text>
              </View>
            </View>

            <View className="flex-row items-center mt-2">
              <View className="bg-white/20 rounded-full p-3 mr-4">
                <Ionicons name="school" size={32} color="#FFFFFF" />
              </View>
              <View className="flex-1">
                <Text className="text-white text-2xl font-bold">
                  Professor IA
                </Text>
                <Text className="text-white/80 text-base mt-1">
                  Tire suas dúvidas sobre qualquer matéria
                </Text>
              </View>
            </View>

            {/* Stats */}
            <View className="bg-white/20 rounded-2xl p-4 mt-4">
              <View className="flex-row items-center justify-around">
                <View className="items-center">
                  <Ionicons name="infinite" size={24} color="#FFFFFF" />
                  <Text className="text-white/80 text-sm mt-1">Ilimitado</Text>
                </View>
                <View className="w-px h-8 bg-white/30" />
                <View className="items-center">
                  <Ionicons name="flash" size={24} color="#FFFFFF" />
                  <Text className="text-white/80 text-sm mt-1">Rápido</Text>
                </View>
                <View className="w-px h-8 bg-white/30" />
                <View className="items-center">
                  <Ionicons name="library" size={24} color="#FFFFFF" />
                  <Text className="text-white/80 text-sm mt-1">Completo</Text>
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* Main content */}
          <View className="px-4 -mt-4 flex-1">
            {/* Card principal */}
            <View className="bg-white rounded-3xl p-5 border border-gray-100">
              {/* Area de pergunta */}
              <View className="mb-4">
                <View className="flex-row items-center mb-3">
                  <View className="bg-purple-100 rounded-full p-2 mr-2">
                    <Ionicons name="help-circle" size={18} color="#8B5CF6" />
                  </View>
                  <Text className="text-gray-800 font-bold text-base">
                    Sua Dúvida
                  </Text>
                </View>

                <View className="bg-gray-50 rounded-2xl border border-gray-200 p-1">
                  <TextInput
                    value={question}
                    onChangeText={setQuestion}
                    placeholder="Digite sua dúvida aqui..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    textAlignVertical="top"
                    className="p-3 text-gray-800 text-base min-h-[120px]"
                    editable={!mutation.isPending}
                  />
                </View>

                {/* Contador de caracteres */}
                <Text className="text-gray-400 text-xs text-right mt-1 mr-1">
                  {question.length} caracteres
                </Text>
              </View>

              {/* Botao de enviar */}
              <TouchableOpacity
                className="rounded-xl p-4 flex-row items-center justify-center"
                style={{
                  backgroundColor: mutation.isPending ? "#C4B5FD" : "#8B5CF6",
                }}
                onPress={handleSend}
                disabled={mutation.isPending}
                activeOpacity={0.8}
              >
                {mutation.isPending ? (
                  <>
                    <ActivityIndicator size="small" color="#FFFFFF" />
                    <Text className="text-white font-bold text-base ml-2">
                      Pensando...
                    </Text>
                  </>
                ) : (
                  <>
                    <Ionicons name="send" size={20} color="#FFFFFF" />
                    <Text className="text-white font-bold text-base ml-2">
                      Enviar Pergunta
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>

            {/* Resposta do professor */}
            {(response !== "" || mutation.isPending) && (
              <View className="bg-white rounded-3xl p-5 border border-gray-100 mt-4">
                <View className="flex-row items-center mb-4">
                  <View className="bg-green-100 rounded-full p-2 mr-2">
                    <Ionicons
                      name="chatbubble-ellipses"
                      size={18}
                      color="#22C55E"
                    />
                  </View>
                  <Text className="text-gray-800 font-bold text-base">
                    Resposta do Professor
                  </Text>
                </View>

                {mutation.isPending ? (
                  <View className="items-center py-8">
                    <View className="bg-purple-50 rounded-full p-4 mb-3">
                      <ActivityIndicator size="large" color="#8B5CF6" />
                    </View>
                    <Text className="text-gray-600 text-base font-medium">
                      Analisando sua dúvida...
                    </Text>
                    <Text className="text-gray-400 text-sm mt-1">
                      Isso pode levar alguns segundos
                    </Text>
                  </View>
                ) : (
                  <>
                    <View className="bg-gray-50 rounded-2xl p-4">
                      <Text className="text-gray-700 text-base leading-7">
                        {response}
                      </Text>
                    </View>

                    {/* Acoes pos-resposta */}
                    <View className="flex-row mt-4">
                      <TouchableOpacity
                        className="flex-1 bg-purple-50 rounded-xl p-3 flex-row items-center justify-center mr-2"
                        onPress={handleNewQuestion}
                        activeOpacity={0.8}
                      >
                        <Ionicons name="add-circle" size={18} color="#8B5CF6" />
                        <Text className="text-purple-600 font-medium text-sm ml-2">
                          Nova Pergunta
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        className="flex-1 bg-green-50 rounded-xl p-3 flex-row items-center justify-center ml-2"
                        onPress={() => {
                          Alert.alert("Obrigado!", "Ficamos felizes em ajudar!");
                        }}
                        activeOpacity={0.8}
                      >
                        <Ionicons name="thumbs-up" size={18} color="#22C55E" />
                        <Text className="text-green-600 font-medium text-sm ml-2">
                          Entendi!
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            )}

            {/* Exemplos de perguntas - apenas quando nao ha resposta */}
            {!hasAsked && !mutation.isPending && (
              <View className="mt-5 mb-4">
                <Text className="text-gray-600 font-bold text-sm mb-3 ml-1">
                  EXEMPLOS DE PERGUNTAS
                </Text>
                {EXAMPLE_QUESTIONS.map((example, index) => (
                  <TouchableOpacity
                    key={index}
                    className="bg-white rounded-xl p-4 mb-2 flex-row items-center border border-gray-100"
                    onPress={() => handleExamplePress(example)}
                    activeOpacity={0.7}
                  >
                    <View className="bg-purple-50 rounded-full p-2 mr-3">
                      <Ionicons
                        name="chatbubble-outline"
                        size={16}
                        color="#8B5CF6"
                      />
                    </View>
                    <Text className="text-gray-600 text-sm flex-1">
                      {example}
                    </Text>
                    <Ionicons name="arrow-forward" size={16} color="#9CA3AF" />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Dicas - sempre visivel no final */}
            {!mutation.isPending && (
              <View className="bg-amber-50 rounded-2xl p-4 mb-6 border border-amber-100">
                <View className="flex-row items-start">
                  <View className="bg-amber-100 rounded-full p-2 mr-3">
                    <Ionicons name="bulb" size={18} color="#F59E0B" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-amber-800 font-bold text-sm mb-1">
                      Dica para melhores respostas
                    </Text>
                    <Text className="text-amber-700 text-xs leading-5">
                      Seja específico na sua pergunta! Quanto mais detalhes você
                      fornecer, mais completa será a explicação do professor.
                    </Text>
                  </View>
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
