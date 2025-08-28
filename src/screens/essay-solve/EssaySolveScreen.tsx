// src/screens/essay/EssayResultScreen.tsx
import React, { useEffect } from 'react'
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  useWindowDimensions
} from 'react-native'
import { useRoute, useNavigation } from '@react-navigation/native'
import Markdown from 'react-native-markdown-display'

type RouteParams = {
  photoUri: string
  feedbackText: unknown
}

export function EssaySolveScreen() {
  const { photoUri, feedbackText } = useRoute().params as RouteParams
  const navigation = useNavigation()
  const { width } = useWindowDimensions()

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📋 Feedback da Redação</Text>

      <Image source={{ uri: photoUri }} style={[styles.image, { width: width - 48 }]} />

      <View style={styles.card}>
        <Markdown style={markdownStyles}>
          {feedbackText}
        </Markdown>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('EssayTips')}
      >
        <Text style={styles.buttonText}>Enviar outra redação</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 16,
  },
  image: {
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
    resizeMode: 'cover',
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#1E40AF',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginBottom: 40,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
})

const markdownStyles = {
  body: {
    color: '#374151',
    fontSize: 16,
    lineHeight: 24,
  },
  heading1: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginVertical: 8,
  },
  list_item: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  bullet_list_icon: {
    marginRight: 8,
    color: '#1E40AF',
  },
  fence: {
    backgroundColor: '#F9FAFB',
    padding: 8,
    borderRadius: 6,
  },
}
