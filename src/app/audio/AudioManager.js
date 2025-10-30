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

  // Геттер для ключей
  get keys() {
    return [...this.#audioMap.keys()];
  }

  play(key) {
    const audio = this.#audioMap.get(key);
    if (!audio) return;

    audio.currentTime = 0; //сброс воспроизведения
    audio.play();
  }
}

export const AudioList = new AudioManager(playlist);
