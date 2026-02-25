import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { HomeScreen } from "../screens/home/HomeScreen";
import { TeacherAssistantScreen } from "../screens/teacher-assistant/TeacherAssistantScreen";
import QuestionCategoriesScreen from "../screens/questions-category/QuestionsCategoryScreen";
import QuestionSubCategoryScreen from "../screens/questions-sub-category/QuestionSubCategoryScreen";
import QuestionsScreen from "../screens/questions/QuestionsScreen";
import QuestionDetail from "../screens/question-detail/QuestionDetail";
import { FirstAidTopicsScreen } from "../screens/first-aid/FirstAidTopicsScreen";
import { FirstAidDetailScreen } from "../screens/first-aid/FirstAidDetailScreen";
import { FinanceTopicsScreen } from "../screens/finance/FinanceTopicsScreen";
import { FinanceDetailScreen } from "../screens/finance/FinanceDetailScreen";
import { QuizCategoryScreen } from "../screens/quiz/QuizCategoryScreen";
import { QuizSubcategoryScreen } from "../screens/quiz/QuizSubcategoryScreen";
import { QuizPlayScreen } from "../screens/quiz/QuizPlayScreen";
import { QuizResultScreen } from "../screens/quiz/QuizResultScreen";
import { ReviewCategoryScreen } from "../screens/review/ReviewCategoryScreen";
import { ReviewPlayScreen } from "../screens/review/ReviewPlayScreen";
import { ReviewResultScreen } from "../screens/review/ReviewResultScreen";
import { StudyPlanSetupScreen } from "../screens/study-plan/StudyPlanSetupScreen";
import { StudyPlanViewScreen } from "../screens/study-plan/StudyPlanViewScreen";

const Stack = createNativeStackNavigator();

export function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="TeacherAssistant"
        component={TeacherAssistantScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="QuestionCategories" component={QuestionCategoriesScreen} options={{ headerShown: false }} />
      <Stack.Screen name="SubCategoriesScreen" component={QuestionSubCategoryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuestionsScreen" component={QuestionsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuestionDetail" component={QuestionDetail} options={{ headerShown: false }} />
      <Stack.Screen name="FirstAidTopics" component={FirstAidTopicsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="FirstAidDetail" component={FirstAidDetailScreen} options={{ headerShown: false }} />
      <Stack.Screen name="FinanceTopics" component={FinanceTopicsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="FinanceDetail" component={FinanceDetailScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuizCategory" component={QuizCategoryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuizSubcategory" component={QuizSubcategoryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuizPlay" component={QuizPlayScreen} options={{ headerShown: false }} />
      <Stack.Screen name="QuizResult" component={QuizResultScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ReviewCategory" component={ReviewCategoryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ReviewPlay" component={ReviewPlayScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ReviewResult" component={ReviewResultScreen} options={{ headerShown: false }} />
      <Stack.Screen name="StudyPlanSetup" component={StudyPlanSetupScreen} options={{ headerShown: false }} />
      <Stack.Screen name="StudyPlanView" component={StudyPlanViewScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
