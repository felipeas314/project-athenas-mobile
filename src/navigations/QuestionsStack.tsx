import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QuestionSolverScreen } from "../screens/question-solver/QuestionSolverScreen";
import { QuestionSolutionResultScreen } from "../screens/question-solver/QuestionSolutionResultScreen";

const Stack = createNativeStackNavigator();

export function QuestionsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="QuestionSolver"
        component={QuestionSolverScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="QuestionSolutionResult"
        component={QuestionSolutionResultScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
