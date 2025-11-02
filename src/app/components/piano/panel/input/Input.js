import Component from '@/components/Component';
import { input } from '@/styles.modules';
import { keyMap } from '../../keyboard/keyMap';
import { ruToEnMap } from '../../keyboard/ruToEnMap';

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
        beforeinput: (e) => this.inputHandler(e),
      },
    }
  ) {
    super(props);
  }

  inputHandler(e) {
    const input = this.element;
    const keyboard = this.root.findChild('Keyboard');

    const controlKeys = [
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
      'Enter',
    ];

    const allowedKeys = [
      ...new Set(
        keyboard.children.flatMap((cur) => {
          const key = keyMap[cur.state.keyCode];
          return key ? [key.toUpperCase(), key.toLowerCase()] : [];
        })
      ),
    ].concat(controlKeys);

    const char = e.data || e.key;
    if (!char) return;

    const lower = char.toLowerCase();
    const translated = ruToEnMap[lower];
    if (translated) {
      e.preventDefault();

      const start = input.selectionStart;
      const end = input.selectionEnd;
      const text = input.value;
      const insert = char === lower ? translated : translated.toUpperCase();

      if (input.value.length >= 34 && start === end) return;

      if (allowedKeys.includes(insert)) {
        input.value = text.slice(0, start) + insert + text.slice(end);
        input.setSelectionRange(start + 1, start + 1);
      }
      return;
    }

    if (!allowedKeys.includes(char)) {
      e.preventDefault();
    }
  }
}
