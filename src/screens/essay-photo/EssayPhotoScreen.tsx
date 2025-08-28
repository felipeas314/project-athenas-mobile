// src/screens/essay-photo/EssayPhotoScreen.tsx
import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { useNavigation } from '@react-navigation/native'

import { useSendEssayPhoto } from '../../hooks/useSendEssayPhoto'

export function EssayPhotoScreen() {
  const [loading, setLoading] = useState(false)
  const [hasPermission, setHasPermission] = useState<boolean | null>(null)
  const navigation = useNavigation()

  // 1️⃣ Pedir permissão
  useEffect(() => {
    ;(async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync()
      setHasPermission(status === 'granted')
    })()
  }, [])

  // 2️⃣ Configurar mutation
  const mutation = useSendEssayPhoto(
    (result) => {
      console.log('######### Result ###############')
      console.log(result)
      navigation.navigate('EssaySolve', {
        photoUri: lastUri,
        feedbackText: result,
      })
    }
  )
  const [lastUri, setLastUri] = useState<string>('')

  // 3️⃣ Abrir a câmera
  async function openCamera() {
    if (!hasPermission) {
      return Alert.alert('Permissão negada', 'Ative a câmera nas configurações.')
    }

    setLoading(true)
    try {
      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        base64: false,
      })
      if (!result.canceled) {
        const uri = result.assets[0].uri
        setLastUri(uri)
        mutation.mutate(uri)
      }
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível abrir a câmera.')
    } finally {
      setLoading(false)
    }
  }

  // 4️⃣ Estados de permissão ou loading
  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>Solicitando permissão da câmera...</Text>
      </View>
    )
  }
  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text>Precisamos de permissão de câmera.</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => ImagePicker.requestCameraPermissionsAsync().then(r => setHasPermission(r.status === 'granted'))}
        >
          <Text style={styles.buttonText}>Conceder Permissão</Text>
        </TouchableOpacity>
      </View>
    )
  }

  // 5️⃣ Tela principal
  return (
    <View style={styles.container}>
      {loading || mutation.isPending ? (
        <ActivityIndicator size="large" color="#1E40AF" />
      ) : (
        <TouchableOpacity style={styles.button} onPress={openCamera}>
          <Text style={styles.buttonText}>Tirar foto da redação</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  button: {
    backgroundColor: '#1E40AF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
})
