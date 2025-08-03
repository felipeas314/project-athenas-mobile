import React, { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import SignInScreen from '../screens/signin/SignInScreen'

const Stack = createNativeStackNavigator()

export function AppNavigator() {

  return (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={SignInScreen} />
        </Stack.Navigator>
    </NavigationContainer>
  )
}
