import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function RootLayout() {
  const router = useRouter();

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0f0f1a' },
          headerTintColor: '#fff',
          contentStyle: { backgroundColor: '#0f0f1a' },
        }}
      >
        <Stack.Screen
          name="chat"
          options={{
            title: 'PhoneClaw',
            headerRight: () => (
              <TouchableOpacity
                onPress={() => router.push('/settings')}
                style={styles.settingsBtn}
                accessibilityLabel="Open settings"
              >
                <Text style={styles.settingsText}>Settings</Text>
              </TouchableOpacity>
            ),
          }}
        />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  settingsBtn: { marginRight: 4 },
  settingsText: { color: '#4f8ef7', fontSize: 15 },
});
