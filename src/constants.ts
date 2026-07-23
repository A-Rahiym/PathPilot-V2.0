import Config from "react-native-config";

const key = Config.GOOGLE_MAPS_API_KEY;
export const API_KEYS = {
  googleMaps: key,
  googlePlaces: key,
  googleGenerativeAI: '',
} as const;

export const BLUETOOTH = {
  targetDeviceAddress: '',
  serviceUUID: '',
  characteristicUUID: '',
  reconnectIntervalMs: 3000,
  maxRetries: 5,
} as const;

export const DEFAULTS = {
  language: 'en' as const,
  voiceGuidance: true,
  units: 'imperial' as const,
  highContrast: false,
  mapZoom: 15,
} as const;