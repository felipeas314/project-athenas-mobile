import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { EssayTipScreen } from "../screens/essay-tip/EssayTipScreen";
import { EssayPhotoScreen } from "../screens/essay-photo/EssayPhotoScreen";
import { EssaySolveScreen } from "../screens/essay-solve/EssaySolveScreen";

const Stack = createNativeStackNavigator();

export function EssayStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="EssayTip" component={EssayTipScreen} />
      <Stack.Screen name="EssayPhoto" component={EssayPhotoScreen} />
      <Stack.Screen name="EssaySolve" component={EssaySolveScreen} />
    </Stack.Navigator>
  );
}
