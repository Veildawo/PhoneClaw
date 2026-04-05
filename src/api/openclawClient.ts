import OpenAI from 'openai';
import { AppConfig } from '../types';

export function createOpenclawClient(config: AppConfig): OpenAI {
  return new OpenAI({
    baseURL: config.apiBaseUrl,
    apiKey: config.apiToken,
    // Required for React Native: disables Node.js environment check
    dangerouslyAllowBrowser: true,
  });
}
