import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useConfig } from '../src/hooks/useConfig';

export default function SettingsScreen() {
  const router = useRouter();
  const { config, updateConfig } = useConfig();

  const [apiUrl, setApiUrl] = useState(config.apiBaseUrl);
  const [apiToken, setApiToken] = useState(config.apiToken);
  const [modelId, setModelId] = useState(config.modelId);

  // Sync local state when config loads from AsyncStorage
  useEffect(() => {
    setApiUrl(config.apiBaseUrl);
    setApiToken(config.apiToken);
    setModelId(config.modelId);
  }, [config.apiBaseUrl, config.apiToken, config.modelId]);

  const handleSave = async () => {
    if (!apiUrl.trim()) {
      Alert.alert('Validation', 'API Base URL cannot be empty.');
      return;
    }
    await updateConfig({
      apiBaseUrl: apiUrl.trim(),
      apiToken: apiToken.trim(),
      modelId: modelId.trim(),
    });
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>API Base URL</Text>
        <TextInput
          style={styles.input}
          value={apiUrl}
          onChangeText={setApiUrl}
          placeholder="https://api.openclaw.ai/v1"
          placeholderTextColor="#555"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
        />

        <Text style={styles.label}>API Token</Text>
        <TextInput
          style={styles.input}
          value={apiToken}
          onChangeText={setApiToken}
          placeholder="sk-..."
          placeholderTextColor="#555"
          autoCapitalize="none"
          autoCorrect={false}
          secureTextEntry
        />

        <Text style={styles.label}>Model ID</Text>
        <TextInput
          style={styles.input}
          value={modelId}
          onChangeText={setModelId}
          placeholder="openclaw-default"
          placeholderTextColor="#555"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <View style={styles.hint}>
          <Text style={styles.hintText}>
            Enter your Openclaw API endpoint and Bearer token. Settings are saved locally on your device.
          </Text>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Settings</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  content: { padding: 20 },
  label: {
    color: '#aaa',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  hint: {
    marginTop: 24,
    padding: 14,
    backgroundColor: '#1a1a2e',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  hintText: {
    color: '#777',
    fontSize: 13,
    lineHeight: 18,
  },
  saveButton: {
    marginTop: 32,
    backgroundColor: '#4f8ef7',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
