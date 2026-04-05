import { useState, useEffect, useCallback } from 'react';
import { AppConfig, DEFAULT_CONFIG } from '../types';
import { loadConfig, saveConfig } from '../storage/configStorage';

export function useConfig() {
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadConfig().then((c) => {
      setConfig(c);
      setIsLoaded(true);
    });
  }, []);

  const updateConfig = useCallback(
    async (partial: Partial<AppConfig>) => {
      const next = { ...config, ...partial };
      setConfig(next);
      await saveConfig(next);
    },
    [config]
  );

  return { config, isLoaded, updateConfig };
}
