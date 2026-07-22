import Voice, {
  type SpeechResultsEvent,
  type SpeechErrorEvent,
} from '@react-native-community/voice';

type Callbacks = {
  onResult?: (text: string) => void;
  onError?: (error: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
};

class SpeechToTextService {
  private callbacks: Callbacks = {};
  private initialized = false;

  private init() {
    if (this.initialized) return;
    this.initialized = true;
    try {
      Voice.onSpeechResults = this.handleResults;
      Voice.onSpeechError = this.handleError;
      Voice.onSpeechStart = this.handleStart;
      Voice.onSpeechEnd = this.handleEnd;
    } catch {}
  }

  private handleResults = (e: SpeechResultsEvent) => {
    const text = e.value?.[0] ?? '';
    if (text) this.callbacks.onResult?.(text);
  };

  private handleError = (e: SpeechErrorEvent) => {
    this.callbacks.onError?.(e.error?.message ?? 'Unknown error');
  };

  private handleStart = () => this.callbacks.onStart?.();

  private handleEnd = () => this.callbacks.onEnd?.();

  setCallbacks(cbs: Callbacks) {
    this.callbacks = cbs;
  }

  async startListening() {
    this.init();
    try {
      await Voice.start('en-US');
    } catch {}
  }

  async stopListening() {
    try {
      await Voice.stop();
    } catch {}
  }

  async destroy() {
    try {
      await Voice.destroy();
    } catch {}
  }
}

export const speechToText = new SpeechToTextService();
