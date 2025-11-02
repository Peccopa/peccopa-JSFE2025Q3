import Component from '@/components/Component';
import { play } from '@/styles.modules';
import { keyMap } from '../../keyboard/keyMap';
import {
  white_active,
  black_active,
  disabled,
  disabled_input,
  disabled_piano,
} from '@/styles.modules';
// import { audioList } from '../../../../audio/AudioManager';

export default class Play extends Component {
  constructor(
    props = {
      element: 'button',
      classes: play,
      type: 'button',
      id: 'play',
      listeners: { pointerup: () => this.playSequence() },
    }
  ) {
    super(props);
  }

  playSequence() {
    const piano = this.root.findChild('Piano');
    const keyboard = this.root.findChild('Keyboard');
    const keys = keyboard.children;
    const input = this.parent.findChild('Input');
    const sequence = input.element.value.trim().split('');

    const sequenceKeys = sequence
      .map((char) =>
        keys.find((k) => {
          return keyMap[k.state.keyCode]?.toLowerCase() === char.toLowerCase();
        })
      )
      .filter(Boolean);

    playSequence(sequenceKeys, this);

    async function playSequence(keys, button) {
      button.root.appState.isPlaying = true;
      button.setClasses(disabled);
      input.setClasses(disabled_input);
      piano.setClasses(disabled_piano);
      for (const key of keys) {
        const {
          state: { sound, color },
        } = key;
        key.play(sound);
        color === 'white'
          ? key.setClasses(white_active)
          : key.setClasses(black_active);
        // const duration = audioList.map.get(sound).duration;
        // await wait(duration * 1000 + delay);
        await wait();
        color === 'white'
          ? key.removeClasses(white_active)
          : key.removeClasses(black_active);
        await wait();
      }
      button.root.appState.isPlaying = false;
      button.removeClasses(disabled);
      input.removeClasses(disabled_input);
      piano.removeClasses(disabled_piano);
    }

    function wait(ms = 150) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }
  }
}
