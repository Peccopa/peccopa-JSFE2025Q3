import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './login.module.scss';
import Title from '../Title/Title';
import Form from '../Form/Form';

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
