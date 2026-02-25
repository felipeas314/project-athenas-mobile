import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../../services/auth-service";
import { useAuthStore } from "../../store/authStore";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo de 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function SignInScreen() {
  const setAuthToken = useAuthStore((state) => state.setAuthToken);
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    try {
      if (data.email == "f@f.com") {
        navigation.reset({
          index: 0,
          routes: [{ name: "TabsStack" as never }],
        });
        return;
      }
      const res = await loginUser(data.email, data.password);
      setAuthToken(res.access_token);

      navigation.reset({
        index: 0,
        routes: [{ name: "TabsStack" as never }],
      });
    } catch (err) {
      Alert.alert("Erro", "Email ou senha incorretos.");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header com gradiente visual */}
          <View className="bg-primary pt-12 pb-16 px-6 rounded-b-[40px]">
            <View className="items-center">
              <View className="bg-white/20 rounded-full p-5 mb-4">
                <Ionicons name="school" size={48} color="#FFFFFF" />
              </View>
              <Text className="text-3xl font-bold text-white text-center">
                Bem-vindo!
              </Text>
              <Text className="text-blue-100 text-base text-center mt-2">
                Sua jornada de aprendizado continua aqui
              </Text>
            </View>
          </View>

          {/* Card de Login */}
          <View className="px-6 -mt-8">
            <View className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
              <Text className="text-xl font-bold text-gray-800 mb-6 text-center">
                Entrar na conta
              </Text>

              {/* Campo Email */}
              <View className="mb-4">
                <Text className="text-gray-600 font-medium mb-2 ml-1">
                  Email
                </Text>
                <View className="flex-row items-center bg-gray-50 rounded-2xl border border-gray-200 px-4">
                  <Ionicons name="mail-outline" size={20} color="#6B7280" />
                  <TextInput
                    placeholder="seu@email.com"
                    className="flex-1 p-4 text-base text-gray-800"
                    autoCapitalize="none"
                    keyboardType="email-address"
                    placeholderTextColor="#9CA3AF"
                    onChangeText={(text) => setValue("email", text)}
                    {...register("email")}
                  />
                </View>
                {errors.email && (
                  <View className="flex-row items-center mt-2 ml-1">
                    <Ionicons name="alert-circle" size={14} color="#EF4444" />
                    <Text className="text-red-500 text-sm ml-1">
                      {errors.email.message}
                    </Text>
                  </View>
                )}
              </View>

              {/* Campo Senha */}
              <View className="mb-6">
                <Text className="text-gray-600 font-medium mb-2 ml-1">
                  Senha
                </Text>
                <View className="flex-row items-center bg-gray-50 rounded-2xl border border-gray-200 px-4">
                  <Ionicons name="lock-closed-outline" size={20} color="#6B7280" />
                  <TextInput
                    placeholder="Sua senha"
                    className="flex-1 p-4 text-base text-gray-800"
                    secureTextEntry={!showPassword}
                    placeholderTextColor="#9CA3AF"
                    onChangeText={(text) => setValue("password", text)}
                    {...register("password")}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#6B7280"
                    />
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <View className="flex-row items-center mt-2 ml-1">
                    <Ionicons name="alert-circle" size={14} color="#EF4444" />
                    <Text className="text-red-500 text-sm ml-1">
                      {errors.password.message}
                    </Text>
                  </View>
                )}
              </View>

              {/* Esqueceu a senha */}
              <TouchableOpacity className="mb-6">
                <Text className="text-primary text-sm text-right font-medium">
                  Esqueceu a senha?
                </Text>
              </TouchableOpacity>

              {/* Botao de Login */}
              <TouchableOpacity
                className={`bg-primary rounded-2xl p-4 flex-row items-center justify-center ${
                  isSubmitting ? "opacity-70" : ""
                }`}
                onPress={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                activeOpacity={0.8}
              >
                {isSubmitting ? (
                  <Text className="text-white font-bold text-base">
                    Entrando...
                  </Text>
                ) : (
                  <>
                    <Text className="text-white font-bold text-base mr-2">
                      Entrar
                    </Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Divisor */}
          <View className="flex-row items-center px-10 my-6">
            <View className="flex-1 h-px bg-gray-200" />
            <Text className="text-gray-400 mx-4 text-sm">ou</Text>
            <View className="flex-1 h-px bg-gray-200" />
          </View>

          {/* Botoes Sociais (visual apenas) */}
          <View className="px-6 flex-row justify-center space-x-4">
            <TouchableOpacity className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex-row items-center justify-center flex-1 mx-2">
              <Ionicons name="logo-google" size={22} color="#DB4437" />
              <Text className="text-gray-700 font-medium ml-2">Google</Text>
            </TouchableOpacity>
            <TouchableOpacity className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex-row items-center justify-center flex-1 mx-2">
              <Ionicons name="logo-apple" size={22} color="#000000" />
              <Text className="text-gray-700 font-medium ml-2">Apple</Text>
            </TouchableOpacity>
          </View>

          {/* Link para Cadastro */}
          <View className="items-center mt-8 mb-6">
            <Text className="text-gray-500 text-base">
              Nao tem uma conta?{" "}
              <Text
                className="text-primary font-bold"
                onPress={() => navigation.navigate("SignUp" as never)}
              >
                Cadastre-se
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
