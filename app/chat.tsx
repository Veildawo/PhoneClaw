import React from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useConfig } from '../src/hooks/useConfig';
import { useChat } from '../src/hooks/useChat';
import { MessageList } from '../src/components/MessageList';
import { ChatInput } from '../src/components/ChatInput';

export default function ChatScreen() {
  const { config, isLoaded } = useConfig();
  const { messages, isStreaming, streamingContent, sendMessage } = useChat(config);

  // Wait for AsyncStorage config to load before rendering
  if (!isLoaded) return null;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <MessageList
          messages={messages}
          streamingContent={streamingContent}
          isStreaming={isStreaming}
        />
        <ChatInput
          onSend={sendMessage}
          disabled={isStreaming || !config.apiToken}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f1a' },
  flex: { flex: 1 },
});
