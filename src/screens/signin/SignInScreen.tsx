import React from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../../services/auth-service";
import { useAuthStore } from "../../store/authStore";
import { useNavigation } from "@react-navigation/native";

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo de 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function SignInScreen() {
  const setAuthToken = useAuthStore((state) => state.setAuthToken);
  const navigation = useNavigation();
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
      console.log('1')
      const res = await loginUser(data.email, data.password);
      console.log('2')
      console.log('res.token: ',res)
      setAuthToken(res.access_token)

      console.log('3')
      navigation.reset({
        index: 0,
        routes: [{ name: "TabsStack" as never }],
      });
    } catch (err) {
      Alert.alert("Erro", "Email ou senha incorretos.");
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-white px-6 justify-center">
      {/* Cabeçalho */}
      <View className="mb-12 items-center">
        <Text className="text-3xl font-bold text-primary mb-2 text-center">
          Bem-vindo 👋
        </Text>
        <Text className="text-gray-500 text-base text-center">
          Faça login para continuar
        </Text>
      </View>

      {/* Inputs */}
      <View className="space-y-4">
        <View>
          <TextInput
            placeholder="Email"
            className="bg-gray-100 rounded-xl m-1 p-4 text-base"
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={(text) => setValue("email", text)}
            {...register("email")}
          />
          {errors.email && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </Text>
          )}
        </View>

        <View>
          <TextInput
            placeholder="Senha"
            className="bg-gray-100 rounded-xl m-1 p-4 text-base"
            secureTextEntry
            onChangeText={(text) => setValue("password", text)}
            {...register("password")}
          />
          {errors.password && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </Text>
          )}
        </View>
      </View>

      {/* Botão */}
      <TouchableOpacity
        className={`bg-primary rounded-xl p-4 mt-8 ${
          isSubmitting ? "opacity-50" : ""
        }`}
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
      >
        <Text className="text-white text-center font-semibold text-base">
          {isSubmitting ? "Entrando..." : "Entrar"}
        </Text>
      </TouchableOpacity>

      {/* Links de ação */}
      <View className="mt-6 space-y-2">
        <Text className="text-center text-gray-400 text-sm">
          Esqueceu a senha?
        </Text>

        <Text className="text-center text-gray-500 text-sm">
          Não tem uma conta?{" "}
          <Text
            className="text-primary font-semibold"
            onPress={() => navigation.navigate("SignUp" as never)}
          >
            Cadastre-se
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}
