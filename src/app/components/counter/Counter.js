import Component from '@/components/Component';
import {
  counter,
  counter_char,
  counter_inner,
  counter_inner_number,
  counter_inner_text,
} from '@/styles.modules';

export default class Counter extends Component {
  constructor(
    char,
    num,
    text,
    props = {
      element: 'div',
      classes: [counter],
    }
  ) {
    super(props);

    this.appendChildren([
      this.setChar(char),
      new Component({
        element: 'div',
        classes: [counter_inner],
        children: [this.setNumber(num), this.setText(text)],
      }),
    ]);
  }

  setChar(content) {
    return new Component({
      element: 'span',
      classes: [counter_char],
      content,
    });
  }

  setNumber(content) {
    return new Component({
      element: 'span',
      classes: [counter_inner_number],
      content,
    });
  }

  setText(content) {
    return new Component({
      element: 'span',
      classes: [counter_inner_text],
      content,
    });
  }
}
