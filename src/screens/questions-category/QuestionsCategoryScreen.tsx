import React from "react";
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { Ionicons,MaterialIcons,MaterialCommunityIcons,FontAwesome,Entypo } from "@expo/vector-icons";
import { useCategories } from "../../hooks/useCategories";
import { useNavigation } from "@react-navigation/native";
import { Category } from "../../types/category";

const { width } = Dimensions.get("window");

export default function QuestionCategoriesScreen() {
  const { data: categories, isLoading } = useCategories();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <ActivityIndicator size="large" color="#1E40AF" />
      </View>
    );
  }

  // Associa ícones com base no nome da categoria
  function handleNavigateToSubcategories(categoryId: number) {
    navigation.navigate('SubCategoriesScreen', { categoryId })
  }

  function renderCategory({ item }: { item: Category }) {
    return (
      <TouchableOpacity
        className="bg-white rounded-2xl items-center justify-center shadow-sm mx-2 my-2"
        style={{ width: width * 0.42, height: width * 0.42 }}
        onPress={() => handleNavigateToSubcategories(item.id)}
      >
        <Ionicons
          name={item.icon}
          size={36}
          color="#1E40AF"
          style={{ marginBottom: 8 }}
        />
        <Text className="text-center text-text font-semibold text-base">
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View className="flex-1 bg-background pt-8 px-4">
      <View className="flex-row items-center mb-6">
        <Ionicons name="grid-outline" size={24} color="#1E40AF" />
        <Text className="ml-2 text-2xl font-extrabold text-primary uppercase tracking-wide">
          Escolha uma Categoria
        </Text>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCategory}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </View>
  );
}
