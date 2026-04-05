import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

interface Props {
  onSend: (text: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: Props) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText('');
    }
  };

  const canSend = !disabled && text.trim().length > 0;

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder={disabled ? 'Configure token in Settings...' : 'Message Openclaw...'}
        placeholderTextColor="#555"
        multiline
        maxLength={4000}
        editable={!disabled}
        onSubmitEditing={Platform.OS === 'web' ? handleSend : undefined}
        blurOnSubmit={false}
      />
      <TouchableOpacity
        style={[styles.button, !canSend && styles.buttonDisabled]}
        onPress={handleSend}
        disabled={!canSend}
        accessibilityLabel="Send message"
      >
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#2a2a3e',
    backgroundColor: '#0f0f1a',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    color: '#fff',
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    fontSize: 16,
    maxHeight: 120,
    marginRight: 8,
  },
  button: {
    backgroundColor: '#4f8ef7',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  buttonDisabled: {
    backgroundColor: '#2a2a3e',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
