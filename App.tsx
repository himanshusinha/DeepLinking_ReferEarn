import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ReferAndEarn from './src/screens/ReferAndEarnScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { RootStackParamList } from './types';
import { navigationRef } from './src/navigationRef';

/* ---------------- STACK ---------------- */

const Stack = createNativeStackNavigator<RootStackParamList>();

/* ---------------- LINKING CONFIG ---------------- */

const linking = {
  prefixes: ['https://refer-web-six.vercel.app'],
  config: {
    screens: {
      ReferAndEarn: '',
      RegisterScreen: 'refer/:inviteCode',
    },
  },
};

/* ---------------- ROOT STACK ---------------- */

function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName="ReferAndEarn"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="ReferAndEarn" component={ReferAndEarn} />
      <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

/* ---------------- APP ---------------- */

export default function App() {
  return (
    <NavigationContainer ref={navigationRef} linking={linking}>
      <RootStack />
    </NavigationContainer>
  );
}
