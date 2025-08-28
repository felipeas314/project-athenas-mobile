import React, { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import SignInScreen from '../screens/signin/SignInScreen'
import { TabsStack } from './TabsStack'
import SignUpScreen from '../screens/signup/SignUpScreen'

const Stack = createNativeStackNavigator()

export function AppNavigator() {

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="TabsStack" component={TabsStack} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
