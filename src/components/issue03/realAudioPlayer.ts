import { atom } from 'nanostores';
import {
  activateSource,
  audioState,
  markSourceStopped,
  registerStopHandler,
} from '../../lib/audioEngine';

export interface RealTrackPlaybackState {
  activeTrackId: string | null;
  status: 'idle' | 'loading' | 'playing' | 'error';
  progress: number; // 0 - 100
  currentTime: number;
  duration: number;
  errorMsg: string | null;
}

export const realTrackState = atom<RealTrackPlaybackState>({
  activeTrackId: null,
  status: 'idle',
  progress: 0,
  currentTime: 0,
  duration: 30,
  errorMsg: null,
});

const SOURCE_ID = 'issue03-real-recording';

let audioEl: HTMLAudioElement | null = null;
let initialized = false;

function ensureInitialized() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  registerStopHandler(SOURCE_ID, () => {
    stopRealTrackInternal(false);
  });

  audioState.subscribe((st) => {
    if (audioEl) {
      audioEl.volume = Math.max(0, Math.min(1, st.volume / 100));
    }
  });
}

function stopRealTrackInternal(notifyEngine = true) {
  if (audioEl) {
    audioEl.pause();
    audioEl.currentTime = 0;
  }
  realTrackState.set({
    activeTrackId: null,
    status: 'idle',
    progress: 0,
    currentTime: 0,
    duration: 30,
    errorMsg: null,
  });
  if (notifyEngine) {
    markSourceStopped(SOURCE_ID);
  }
}

export function stopRealTrack() {
  stopRealTrackInternal(true);
}

export async function toggleRealTrack(params: {
  id: string;
  title: string;
  artist: string;
  previewUrl: string;
  localAudioFile?: string;
  color: string;
  genreLabel: string;
}) {
  if (typeof window === 'undefined') return;
  ensureInitialized();

  const cur = realTrackState.get();
  if (cur.activeTrackId === params.id && (cur.status === 'playing' || cur.status === 'loading')) {
    stopRealTrackInternal(true);
    return;
  }

  // Stop any other Web Audio / smplr / previous real track
  activateSource(SOURCE_ID, {
    label: `${params.title} · ${params.artist.split('·')[0].trim()}`,
    emotion: `真实原声 · ${params.genreLabel}`,
    color: params.color,
  });

  if (!audioEl) {
    audioEl = new Audio();
    audioEl.preload = 'auto';
  } else {
    audioEl.pause();
  }

  audioEl.volume = Math.max(0, Math.min(1, audioState.get().volume / 100));

  realTrackState.set({
    activeTrackId: params.id,
    status: 'loading',
    progress: 0,
    currentTime: 0,
    duration: 30,
    errorMsg: null,
  });

  const el = audioEl;
  el.ontimeupdate = () => {
    if (realTrackState.get().activeTrackId !== params.id) return;
    const dur = el.duration && Number.isFinite(el.duration) ? el.duration : 30;
    realTrackState.set({
      ...realTrackState.get(),
      status: 'playing',
      currentTime: el.currentTime,
      duration: dur,
      progress: Math.min(100, (el.currentTime / dur) * 100),
    });
  };

  el.onended = () => {
    if (realTrackState.get().activeTrackId !== params.id) return;
    stopRealTrackInternal(true);
  };

  el.onerror = () => {
    if (realTrackState.get().activeTrackId !== params.id) return;
    realTrackState.set({
      activeTrackId: params.id,
      status: 'error',
      progress: 0,
      currentTime: 0,
      duration: 30,
      errorMsg: '原声预览加载受限，请直接点击 B站 / YouTube 听完整版。',
    });
    markSourceStopped(SOURCE_ID);
  };

  // Try official 30s Apple Music / iTunes real studio preview first
  el.src = params.previewUrl;
  try {
    await el.play();
    if (realTrackState.get().activeTrackId === params.id) {
      realTrackState.set({
        ...realTrackState.get(),
        status: 'playing',
      });
    }
  } catch {
    if (realTrackState.get().activeTrackId === params.id) {
      realTrackState.set({
        activeTrackId: params.id,
        status: 'error',
        progress: 0,
        currentTime: 0,
        duration: 30,
        errorMsg: '当前网络无法直连试听源，请点击右侧 B站 / YouTube 聆听完整原声。',
      });
      markSourceStopped(SOURCE_ID);
    }
  }
}
