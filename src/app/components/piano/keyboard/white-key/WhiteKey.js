import Component from '@/components/Component';
import { white_key, switcher } from '@/styles.modules';
import { AudioList } from '../../../../audio/AudioManager';

export default class WhiteKey extends Component {
  #key = null;
  constructor(
    content,
    props = {
      element: 'li',
      classes: white_key,
      children: [
        new Component({
          element: 'span',
          content: '⚙',
          classes: switcher,
        }),
        new Component({
          element: 'span',
          content,
        }),
      ],
    }
  ) {
    super(props);
    this.#key = content;
    this.setListeners({
      pointerdown: () => this.play(),
    });
  }

  play() {
    const foundKey = Array.from(AudioList.keys).find((key) => {
      return key.endsWith(this.#key.toLowerCase());
    });
    if (foundKey) {
      AudioList.play(foundKey);
    }
  }
}
