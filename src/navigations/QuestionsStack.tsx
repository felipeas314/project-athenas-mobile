import { createNativeStackNavigator } from '@react-navigation/native-stack'
import QuestionsScreen from '../screens/questions/QuestionsScreen'
import QuestionsCategoryScreen from '../screens/questions-category/QuestionsCategoryScreen'
import SubjectCategoryScreen from '../screens/subject-category/SubjectCategoryScreen'
import QuestionDetail from '../screens/question-detail/QuestionDetail'
import { QuestionTipScreen } from '../screens/question-tip/QuestionTipScreen'

const Stack = createNativeStackNavigator()

export function QuestionsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="QuestionTip" component={QuestionTipScreen} />
    </Stack.Navigator>
  )
}
