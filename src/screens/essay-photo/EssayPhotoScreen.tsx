import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { useSendEssayPhoto } from "../../hooks/useSendEssayPhoto";

export function EssayPhotoScreen() {
  const [loading, setLoading] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [lastUri, setLastUri] = useState<string>("");
  const navigation = useNavigation<any>();

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const mutation = useSendEssayPhoto((result) => {
    navigation.navigate("EssaySolve" as never, {
      photoUri: lastUri,
      feedbackText: result,
    } as never);
  });

  async function openCamera() {
    if (!hasPermission) {
      return Alert.alert(
        "Permissão negada",
        "Ative a câmera nas configurações."
      );
    }

    setLoading(true);
    try {
      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        base64: false,
      });
      if (!result.canceled) {
        const uri = result.assets[0].uri;
        setLastUri(uri);
        mutation.mutate(uri);
      }
    } catch (e) {
      Alert.alert("Erro", "Não foi possível abrir a câmera.");
    } finally {
      setLoading(false);
    }
  }

  async function openGallery() {
    setLoading(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        quality: 0.8,
        base64: false,
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
      });
      if (!result.canceled) {
        const uri = result.assets[0].uri;
        setLastUri(uri);
        mutation.mutate(uri);
      }
    } catch (e) {
      Alert.alert("Erro", "Não foi possível abrir a galeria.");
    } finally {
      setLoading(false);
    }
  }

  if (hasPermission === null) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <View className="flex-1 justify-center items-center">
          <View className="bg-pink-100 rounded-full p-6 mb-4">
            <ActivityIndicator size="large" color="#EC4899" />
          </View>
          <Text className="text-lg font-semibold text-gray-800">
            Solicitando permissão...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (loading || mutation.isPending) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <LinearGradient
          colors={["#EC4899", "#DB2777"]}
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
          <View className="bg-pink-100 rounded-full p-8 mb-6">
            <ActivityIndicator size="large" color="#EC4899" />
          </View>
          <Text className="text-xl font-bold text-gray-800 text-center">
            {mutation.isPending ? "Analisando redação..." : "Carregando..."}
          </Text>
          <Text className="text-gray-500 mt-2 text-center">
            {mutation.isPending
              ? "Nossa IA está corrigindo sua redação.\nIsso pode levar alguns segundos."
              : "Aguarde um momento..."}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header com gradiente */}
        <LinearGradient
          colors={["#EC4899", "#DB2777"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 40 }}
        >
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="bg-white/20 rounded-full p-2"
            >
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <View className="bg-white/20 rounded-full px-4 py-2">
              <Text className="text-white font-bold">IA</Text>
            </View>
          </View>

          <View className="items-center mt-2">
            <View className="bg-white/20 rounded-full p-4 mb-4">
              <Ionicons name="document-text" size={40} color="#FFFFFF" />
            </View>
            <Text className="text-white text-2xl font-bold text-center">
              Corrigir Redação
            </Text>
            <Text className="text-white/80 text-center mt-2">
              Tire uma foto e nossa IA corrige!
            </Text>
          </View>
        </LinearGradient>

        {/* Content */}
        <View className="px-4 -mt-6">
          {/* Card principal */}
          <View className="bg-white rounded-3xl p-6 border border-gray-100 mb-4">
            <View className="flex-row items-center mb-4">
              <View className="bg-pink-100 rounded-full p-2 mr-3">
                <Ionicons name="bulb" size={20} color="#EC4899" />
              </View>
              <Text className="text-gray-800 font-bold text-base">
                Dicas para melhor resultado
              </Text>
            </View>

            <View className="space-y-3">
              <View className="flex-row items-start">
                <View className="bg-green-100 rounded-full p-1 mr-3 mt-0.5">
                  <Ionicons name="checkmark" size={14} color="#22C55E" />
                </View>
                <Text className="text-gray-600 flex-1">
                  Enquadre bem toda a redação na foto
                </Text>
              </View>
              <View className="flex-row items-start">
                <View className="bg-green-100 rounded-full p-1 mr-3 mt-0.5">
                  <Ionicons name="checkmark" size={14} color="#22C55E" />
                </View>
                <Text className="text-gray-600 flex-1">
                  Certifique-se que a letra está legível
                </Text>
              </View>
              <View className="flex-row items-start">
                <View className="bg-green-100 rounded-full p-1 mr-3 mt-0.5">
                  <Ionicons name="checkmark" size={14} color="#22C55E" />
                </View>
                <Text className="text-gray-600 flex-1">
                  Evite sombras e reflexos na imagem
                </Text>
              </View>
            </View>
          </View>

          {/* Botões */}
          <TouchableOpacity
            className="bg-pink-500 rounded-2xl p-5 flex-row items-center justify-center mb-3"
            onPress={openCamera}
            activeOpacity={0.8}
          >
            <View className="bg-white/20 rounded-full p-2 mr-3">
              <Ionicons name="camera" size={24} color="#FFFFFF" />
            </View>
            <Text className="text-white font-bold text-lg">
              Tirar Foto da Redação
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-white rounded-2xl p-5 flex-row items-center justify-center border border-gray-200"
            onPress={openGallery}
            activeOpacity={0.8}
          >
            <View className="bg-pink-100 rounded-full p-2 mr-3">
              <Ionicons name="images" size={24} color="#EC4899" />
            </View>
            <Text className="text-pink-600 font-bold text-lg">
              Escolher da Galeria
            </Text>
          </TouchableOpacity>

          {/* Info */}
          <View className="bg-pink-50 rounded-2xl p-4 mt-4 border border-pink-100">
            <View className="flex-row items-start">
              <View className="bg-pink-100 rounded-full p-2 mr-3">
                <Ionicons name="sparkles" size={18} color="#EC4899" />
              </View>
              <View className="flex-1">
                <Text className="text-pink-800 font-bold text-sm mb-1">
                  Correção com IA
                </Text>
                <Text className="text-pink-700 text-sm leading-5">
                  Nossa inteligência artificial analisa sua redação e fornece
                  feedback detalhado sobre estrutura, coerência e gramática.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
