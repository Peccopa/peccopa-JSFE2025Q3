import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/baseComponent';
import styles from './login.module.scss';
import Title from '../title/title';
import Form from '../form/form';

export default class Login extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'div',
      classes: styles.login,
      ...props,
    });

    this.render();
  }

  render() {
    this.setChildren([new Title({ parent: this }), new Form({ parent: this })]);
  }
}
