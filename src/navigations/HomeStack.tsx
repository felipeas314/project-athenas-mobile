import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text } from 'react-native';

import { HomeScreen } from "../screens/home/HomeScreen";
import { TeacherAssistantScreen } from "../screens/teacher-assistant/TeacherAssistantScreen";
import QuestionCategoriesScreen from "../screens/questions-category/QuestionsCategoryScreen";
import QuestionSubCategoryScreen from "../screens/questions-sub-category/QuestionSubCategoryScreen";
import { FirstAidTopicsScreen } from "../screens/first-aid/FirstAidTopicsScreen";
import { FirstAidDetailScreen } from "../screens/first-aid/FirstAidDetailScreen";
import { useAuthStore } from "../store/authStore";

const Stack = createNativeStackNavigator();

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerTitle: () => {
            const user = useAuthStore.getState().user;
            return (
              <Text className="text-sm font-semibold text-primary">
                {user?.email ? `Bem-vindo, ${user.email}` : "Bem-vindo"}
              </Text>
            );
          },
          headerTitleAlign: 'left' // ou 'center'
 // ou 'left' se quiser alinhado à esquerda
        }}
      />
      <Stack.Screen
        name="TeacherAssistant"
        component={TeacherAssistantScreen}
      />
      <Stack.Screen
        name="QuestionCategories"
        component={QuestionCategoriesScreen}
      />
      <Stack.Screen
        name="SubCategoriesScreen"
        component={QuestionSubCategoryScreen}
      />
      <Stack.Screen name="FirstAidTopics" component={FirstAidTopicsScreen} />
      <Stack.Screen name="FirstAidDetail" component={FirstAidDetailScreen} />
    </Stack.Navigator>
  );
}
