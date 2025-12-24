import type { BaseComponentProps } from '../../types/components';
import BaseComponent from '../../core/BaseComponent';
import styles from './title.module.scss';
import appStore from '../../services/appStore';

export default class Title extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      tag: 'h1',
      classes: styles.title,
      ...props,
    });

    this.render();
  }

  render() {
    const { page } = appStore.getState();
    if (page === 'Login') this.showLoginTitle();
    if (page === 'Start') this.showStartTitle();
  }

  showLoginTitle() {
    this.setContent('Login');
  }

  showStartTitle() {
    this.setContent('RSS Puzzle');
  }
}
