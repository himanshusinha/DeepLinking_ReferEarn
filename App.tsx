import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ReferAndEarn from './src/screens/ReferAndEarnScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking = {
  prefixes: ['https://pntstore.in/refer'],
  config: {
    screens: {
      RegisterScreen: 'RegisterScreen/:inviteCode',
    },
  },
};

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

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <RootStack />
    </NavigationContainer>
  );
}
