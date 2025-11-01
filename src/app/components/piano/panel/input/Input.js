import Component from '@/components/Component';
import { input } from '@/styles.modules';
import { keyMap } from '../../keyboard/keyMap';

export default class Input extends Component {
  constructor(
    props = {
      element: 'input',
      classes: input,
      type: 'text',
      id: 'input',
      placeholder: 'Type here...',
      attributes: { autocomplete: 'off', maxlength: 34 },
      listeners: {
        keydown: (e) => this.inputControl(e),
      },
    }
  ) {
    super(props);
  }

  inputControl(e) {
    const controlKeys = [
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
      'Enter',
    ];

    const keyboard = this.root.findChild('Keyboard');
    const allowedKeys = [
      ...new Set(
        keyboard.children.flatMap((cur) => {
          const key = keyMap[cur.state.keyCode];
          return key ? [key.toUpperCase(), key.toLowerCase()] : [];
        })
      ),
    ].concat(controlKeys);

    if (!allowedKeys.includes(e.key)) {
      e.preventDefault();
    }
  }
}
