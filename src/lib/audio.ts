export interface PlaySoundOptions {
  volume?: number; // 0.0 - 1.0
  loop?: boolean;
  playbackRate?: number; // e.g., 1.0 normal
  interrupt?: boolean; // restart if already playing
}

const audioCache = new Map<string, HTMLAudioElement>();

function getSrc(name: string) {
  return `/audio/${encodeURIComponent(name)}.mp3`;
}

export function preloadSounds(names: string[]) {
  names.forEach((name) => {
    const src = getSrc(name);
    if (!audioCache.has(src)) {
      const audio = new Audio(src);
      audio.preload = "auto";
      audioCache.set(src, audio);
    }
  });
}

export function playSound(name: string, options: PlaySoundOptions = {}) {
  const src = getSrc(name);
  let audio = audioCache.get(src);
  if (!audio) {
    audio = new Audio(src);
    audio.preload = "auto";
    audioCache.set(src, audio);
  }

  if (options.interrupt) {
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {}
  }

  if (typeof options.volume === "number") {
    audio.volume = Math.min(1, Math.max(0, options.volume));
  }
  if (typeof options.playbackRate === "number") {
    audio.playbackRate = options.playbackRate;
  }
  audio.loop = !!options.loop;

  return audio.play().catch(() => {
    // Ignore autoplay restriction errors
  });
}

export function stopSound(name: string) {
  const src = getSrc(name);
  const audio = audioCache.get(src);
  if (audio) {
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {}
  }
}

export function isSoundCached(name: string) {
  return audioCache.has(getSrc(name));
}

export function playSoundUrl(url: string, options: PlaySoundOptions = {}) {
  let audio = audioCache.get(url);
  if (!audio) {
    audio = new Audio(url);
    audio.preload = "auto";
    audioCache.set(url, audio);
  }

  if (options.interrupt) {
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {}
  }

  if (typeof options.volume === "number") {
    audio.volume = Math.min(1, Math.max(0, options.volume));
  }
  if (typeof options.playbackRate === "number") {
    audio.playbackRate = options.playbackRate;
  }
  audio.loop = !!options.loop;

  return audio.play().catch(() => {
    // Ignore autoplay restriction errors
  });
}
