import { Stack } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="explore" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="class" />
      <Stack.Screen name="class-details" />
      <Stack.Screen name="class-details-appdev" />
      <Stack.Screen name="performance" />
    </Stack>
  );
}