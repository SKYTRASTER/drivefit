import {Capacitor} from '@capacitor/core';
import {TextToSpeech} from '@capacitor-community/text-to-speech';

const DEFAULT_LANG = 'ru-RU';
const DEFAULT_RATE = 1.08;
const DEFAULT_PITCH = 1;
const DEFAULT_VOLUME = 1;

function speakWithBrowser(text: string) {
  if (!text.trim() || !window.speechSynthesis) {
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = DEFAULT_LANG;
  utterance.rate = DEFAULT_RATE;
  utterance.pitch = DEFAULT_PITCH;
  utterance.volume = DEFAULT_VOLUME;
  window.speechSynthesis.speak(utterance);
}

async function speakWithNative(text: string) {
  await TextToSpeech.stop();
  await TextToSpeech.speak({
    text,
    lang: DEFAULT_LANG,
    rate: DEFAULT_RATE,
    pitch: DEFAULT_PITCH,
    volume: DEFAULT_VOLUME,
  });
}

export async function getNativeTtsStatus() {
  if (Capacitor.getPlatform() !== 'android') {
    return {
      isAndroid: false,
      engineReady: true,
      languageSupported: true,
    };
  }

  try {
    const [{languages}, {supported}] = await Promise.all([
      TextToSpeech.getSupportedLanguages(),
      TextToSpeech.isLanguageSupported({lang: DEFAULT_LANG}),
    ]);

    return {
      isAndroid: true,
      engineReady: languages.length > 0,
      languageSupported: supported,
    };
  } catch (error) {
    console.warn('Failed to inspect native Android TTS status.', error);
    return {
      isAndroid: true,
      engineReady: false,
      languageSupported: false,
    };
  }
}

export async function openNativeTtsInstall() {
  if (Capacitor.getPlatform() !== 'android') {
    return;
  }

  await TextToSpeech.openInstall();
}

export async function speak(text: string) {
  if (!text.trim()) {
    return;
  }

  if (Capacitor.getPlatform() !== 'android') {
    speakWithBrowser(text);
    return;
  }

  try {
    await speakWithNative(text);
  } catch (error) {
    console.warn('Native Android TTS failed, falling back to browser speech synthesis.', error);
    speakWithBrowser(text);
  }
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();

  if (Capacitor.getPlatform() === 'android') {
    void TextToSpeech.stop().catch(error => {
      console.warn('Native Android TTS stop failed.', error);
    });
  }
}
