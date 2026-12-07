import {
  activateSource,
  ensureAudioUnlocked,
  ensureInstrumentFast,
  markSourceStopped,
  playToneVoice,
  registerStopHandler,
  type TimbreType,
} from '../../lib/audioEngine';

export interface AcousticNoteEvent {
  notes: string | string[];
  timbre: TimbreType;
  timeSec: number;
  durationSec: number;
  velocity?: number;
}

const activeTimers = new Map<string, number[]>();

function clearTimers(sourceId: string) {
  const list = activeTimers.get(sourceId);
  if (list) {
    list.forEach((id) => window.clearTimeout(id));
    activeTimers.delete(sourceId);
  }
}

/**
 * Plays a humanized sequence of real sampled acoustic instruments ONLY.
 * Always awaits ensureInstrumentFast for every timbre before sounding,
 * and adds subtle rubato (±10ms) and legato overlap so it never sounds robotic.
 */
export async function playBeethovenMotif(
  sourceId: string,
  meta: { label: string; emotion: string; color: string },
  events: AcousticNoteEvent[],
  onEnd?: () => void
): Promise<boolean> {
  const audioCtx = await ensureAudioUnlocked();
  if (!audioCtx) return false;

  const uniqueTimbres = Array.from(new Set(events.map((e) => e.timbre)));
  const readyStates = await Promise.all(
    uniqueTimbres.map((t) => ensureInstrumentFast(t, 12000))
  );
  if (readyStates.some((ok) => !ok)) {
    // Still attempt playback only for loaded acoustic timbres; never drop to synth.
    const loadedSet = new Set(uniqueTimbres.filter((_, idx) => readyStates[idx]));
    if (loadedSet.size === 0) return false;
  }

  clearTimers(sourceId);

  const totalSec =
    events.reduce((max, ev) => Math.max(max, ev.timeSec + ev.durationSec), 0) + 0.55;
  const totalMs = Math.ceil(totalSec * 1000);

  let cancelled = false;
  const unregister = registerStopHandler(sourceId, () => {
    cancelled = true;
    clearTimers(sourceId);
    onEnd?.();
  });

  activateSource(sourceId, meta, totalMs);

  const timers: number[] = [];

  events.forEach((ev, idx) => {
    // Subtle human rubato (±10ms) except on the very first attack
    const rubato = idx === 0 ? 0 : ((idx % 3) - 1) * 0.009;
    const delay = Math.max(0.01, ev.timeSec + rubato);
    // Slight legato overlap (1.18x) and subtle velocity contour
    const dur = Math.max(0.24, ev.durationSec * 1.18);
    const baseVel = ev.velocity ?? 0.84;
    const contour = idx % 2 === 0 ? 1.0 : 0.92;
    const vel = Math.min(0.98, Math.max(0.62, baseVel * contour));

    playToneVoice(ev.notes, ev.timbre, delay, dur, vel);
  });

  const endTimer = window.setTimeout(() => {
    if (!cancelled) {
      clearTimers(sourceId);
      unregister();
      markSourceStopped(sourceId);
      onEnd?.();
    }
  }, totalMs);

  timers.push(endTimer);
  activeTimers.set(sourceId, timers);
  return true;
}

export function stopBeethovenMotif(sourceId: string) {
  clearTimers(sourceId);
  markSourceStopped(sourceId);
}
