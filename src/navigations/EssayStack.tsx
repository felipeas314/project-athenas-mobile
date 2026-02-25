import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { EssayPhotoScreen } from "../screens/essay-photo/EssayPhotoScreen";
import { EssaySolveScreen } from "../screens/essay-solve/EssaySolveScreen";

const Stack = createNativeStackNavigator();

export function EssayStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="EssayPhoto"
        component={EssayPhotoScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EssaySolve"
        component={EssaySolveScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
