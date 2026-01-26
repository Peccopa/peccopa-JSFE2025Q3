import { URL } from '@/constants/url';

export default class SoundManager {
  private static clickAudio = new Audio(URL.APP_SOUNDS.BASE_BUTTON_CLICK);

  static playClick() {
    const audio = SoundManager.clickAudio;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
}
