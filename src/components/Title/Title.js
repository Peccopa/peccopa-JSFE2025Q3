import BaseComponent from '@/core/BaseComponent';
import style from './Title.module';

export default class Title extends BaseComponent {
  constructor(props) {
    super({
      ...props,
      classes: style[props.element],
    });

    // this.setChildren([new StartScreen({ parent: this })]);
  }
}
