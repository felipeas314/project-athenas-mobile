import React, { useState } from 'react'
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useAssistantQuestion } from '../../hooks/useAssistantTeacher'

export function TeacherAssistantScreen() {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState('')
  const navigation = useNavigation()

  const mutation = useAssistantQuestion(
    (data) => setResponse(data),
    () => Alert.alert('Erro', 'Não foi possível enviar sua dúvida.')
  )

  function handleSend() {
    if (!question.trim()) {
      return Alert.alert('Atenção', 'Digite sua dúvida antes de enviar.')
    }

    Keyboard.dismiss()

    setResponse('')
    mutation.mutate(question)
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={{ padding: 24 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text className="text-xl font-bold text-primary mb-4">
              Professor Assistente
            </Text>

            <Text className="text-base text-text mb-2">Digite sua dúvida:</Text>

            <TextInput
              value={question}
              onChangeText={setQuestion}
              placeholder="Ex: Como usar argumentos de autoridade em redações?"
              multiline
              textAlignVertical="top"
              className="bg-white rounded-xl p-4 text-text border border-gray-200 h-48 mb-4"
            />

            <TouchableOpacity
              className={`bg-primary rounded-xl py-4 items-center mb-6 ${
                mutation.isPending ? 'opacity-50' : ''
              }`}
              onPress={handleSend}
              disabled={mutation.isPending}
            >
              <Text className="text-white font-semibold text-base">
                {mutation.isPending ? 'Enviando...' : 'Enviar dúvida'}
              </Text>
            </TouchableOpacity>

            {response !== '' && (
              <View className="bg-white rounded-xl p-4 shadow-md">
                <Text className="text-text text-base leading-relaxed">{response}</Text>
              </View>
            )}
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
