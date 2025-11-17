import BaseComponent from '@/core/BaseComponent';
import Title from '../Title/Title';
import { dispatch } from '../../core/dispatcher';
import styles from './SettingsScreen.module';
import Back from '../Back/Back';
import appStore from '../../core/appStore';
import soundMenuClick from '@/assets/sounds/panel-click.mp3';

export default class SettingsScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    this.unsubscribes = appStore.subscribe([
      this.handleChangeSound,
      this.handleChangeTheme,
    ]);

    this.render();
  }

  render() {
    const container = new BaseComponent({
      parent: this,
      element: 'div',
      classes: styles.container,
    });

    const sound = new Title({
      element: 'h2',
      content: `SOUND: ${appStore.getState().sound}`,
      parent: container,
      listeners: {
        click: (event) => {
          dispatch({
            type: `sound_TOGGLE`,
            from: 'SettingsSound',
            event,
          });
          if (appStore.getState().sound === 'ON') {
            const click = new Audio(soundMenuClick);
            click.play();
          }
        },
      },
    });

    const theme = new Title({
      element: 'h2',
      content: `THEME: ${appStore.getState().theme}`,
      parent: container,
      listeners: {
        click: (event) => {
          if (appStore.getState().sound === 'ON') {
            const click = new Audio(soundMenuClick);
            click.play();
          }
          dispatch({
            type: `theme_TOGGLE`,
            from: 'SettingsTheme',
            event,
          });
        },
      },
    });

    this.setChildren([
      container.setChildren([sound, theme]),
      new Back({ parent: this }),
    ]);
  }

  handleChangeSound(_, { from, event } = {}) {
    if (from === 'SettingsSound') {
      event.target.textContent = `SOUND: ${appStore.getState().sound}`;
    }
  }

  handleChangeTheme(_, { from, event } = {}) {
    if (from === 'SettingsTheme') {
      event.target.textContent = `THEME: ${appStore.getState().theme}`;
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    }
  }

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
