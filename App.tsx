
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import BusinessDetailScreen from './src/screens/BusinessDetailScreen';
import { RootStackParamList } from './src/types/navigation';
import PublishBusinessScreen from './src/screens/PublishBusinessScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="BusinessDetail"
          component={BusinessDetailScreen}
        />
        <Stack.Screen
          name="PublishBusiness"
          component={PublishBusinessScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
