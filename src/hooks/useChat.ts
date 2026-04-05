import { useState, useCallback, useRef, useEffect } from 'react';
import { ChatMessage, AppConfig } from '../types';
import { createOpenclawClient } from '../api/openclawClient';

export function useChat(config: AppConfig) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const abortRef = useRef<(() => void) | null>(null);

  // Cancel any in-flight stream on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.();
    };
  }, []);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isStreaming) return;

      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: text.trim(),
        createdAt: Date.now(),
      };

      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setIsStreaming(true);
      setStreamingContent('');

      const client = createOpenclawClient(config);

      try {
        const stream = client.chat.completions.stream({
          model: config.modelId,
          messages: updatedMessages.map(({ role, content }) => ({ role, content })),
        });

        abortRef.current = () => stream.abort();

        let accumulated = '';
        for await (const chunk of stream) {
          const delta = chunk.choices[0]?.delta?.content ?? '';
          accumulated += delta;
          setStreamingContent(accumulated);
        }

        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: accumulated,
          createdAt: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err: unknown) {
        const errorText = err instanceof Error ? err.message : 'Unknown error';
        const errorMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Error: ${errorText}`,
          createdAt: Date.now(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsStreaming(false);
        setStreamingContent('');
        abortRef.current = null;
      }
    },
    [messages, isStreaming, config]
  );

  const clearMessages = useCallback(() => setMessages([]), []);

  return { messages, isStreaming, streamingContent, sendMessage, clearMessages };
}
