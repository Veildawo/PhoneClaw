import React, { useRef, useEffect } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ChatMessage } from '../types';
import { MessageBubble } from './MessageBubble';

interface Props {
  messages: ChatMessage[];
  streamingContent: string;
  isStreaming: boolean;
}

export function MessageList({ messages, streamingContent, isStreaming }: Props) {
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    if (messages.length > 0 || isStreaming) {
      listRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages.length, streamingContent, isStreaming]);

  const streamingMessage: ChatMessage = {
    id: 'streaming',
    role: 'assistant',
    content: streamingContent,
    createdAt: Date.now(),
  };

  return (
    <FlatList
      ref={listRef}
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MessageBubble message={item} />}
      ListFooterComponent={
        isStreaming ? <MessageBubble message={streamingMessage} isStreaming /> : null
      }
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: 12, flexGrow: 1 },
});
