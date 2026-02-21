import type { BaseComponentProps } from '@/types/components/BaseComponent.types';
import BaseComponent from '@/core/components/BaseComponent';
import styles from './app.module.scss';
import '@/styles/global.scss';

export default class App extends BaseComponent {
  constructor(props?: BaseComponentProps) {
    super({
      classes: styles.app,
      ...props,
    });

    this.render();
  }

  private render() {}
}
