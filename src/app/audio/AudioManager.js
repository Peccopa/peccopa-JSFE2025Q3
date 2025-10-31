import { playlist } from './playlist';

export class AudioManager {
  #audioMap = new Map();

  constructor(playlist) {
    Object.entries(playlist).forEach(([key, src]) => {
      const audio = new Audio(src);
      audio.preload = 'auto';
      this.#audioMap.set(key, audio);
    });
  }

  get map() {
    return this.#audioMap;
  }

  get keys() {
    return [...this.#audioMap.keys()];
  }

  play(key) {
    const audio = this.#audioMap.get(key);
    if (!audio) return;
    audio.currentTime = 0;
    audio.play();
  }
}

export const audioList = new AudioManager(playlist);
