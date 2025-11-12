import BaseComponent from '@/core/BaseComponent';
import style from './Title.module';

export default class Title extends BaseComponent {
  constructor(props) {
    super({
      classes: style[props.element],
      ...props,
    });
  }
}
