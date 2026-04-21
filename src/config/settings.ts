/**
 * APP CONFIGURATION
 * Input your API keys and Firebase settings here.
 */

export const CONFIG = {
  // AI PROVIDER CONFIG
  AI_PROVIDER: 'gemini' as 'openai' | 'gemini', // Switch between 'openai' and 'gemini'
  AI_PROVIDER_API_KEY: 'AIzaSyAUlKs-pG295vzrCd0SF05YMBMe4MIuG_0',
  AI_BASE_URL: '', // or your custom backend proxy
  DEFAULT_MODEL: 'gemini-1.5-flash', // for Gemini use 'gemini-1.5-flash' or 'gemini-1.5-pro'

  // FIREBASE CONFIG (Optional for Web SDK, but RN Firebase uses native files)
  // For RN CLI, you MUST place google-services.json in /android/app/
  // and GoogleService-Info.plist in /ios/
  FIREBASE_PROJECT_ID: 'docmindai-6f0e0',

  // MOCK MODE (Toggle this to true to use dummy data without calling APIs)
  USE_MOCK_DATA: false,
};
