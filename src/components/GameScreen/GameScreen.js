import BaseComponent from '@/core/BaseComponent';
import styles from './GameScreen.module';
import AssistPanel from './AssistPanel/AssistPanel';
import ControlPanel from './ControlPanel/ControlPanel';
import InfoPanel from './InfoPanel/InfoPanel';
import GameGrid from './GameGrid/GameGrid';
import Back from '../Back/Back';
import appStore from '../../core/appStore';
import Overlay from '../Overlay/Overlay';
import Modal from '../Modal/Modal';
import soundGameWin from '@/assets/sounds/bell.mp3';

export default class GameScreen extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.screen, 'hidden'],
      parent,
    });

    this.unsubscribes = appStore.subscribe([
      this.handleShowOverlay,
      this.handleShowModal,
    ]);

    this.render();
  }

  render() {
    this.children.forEach((child) => child.remove());
    this.children.length = 0;

    this.setChildren([
      new InfoPanel({ parent: this }),
      new ControlPanel({ parent: this }),
      new AssistPanel({ parent: this }),
      new GameGrid({ parent: this }),
      new Back({ parent: this }),
    ]);
  }

  handleShowOverlay = (state, { action }) => {
    if (action === 'GameWin') {
      const overlay = new Overlay({ parent: this });
      this.setChildren([overlay]);
      setTimeout(() => {
        overlay.show();
      }, 0);
    }
  };

  handleShowModal = (state, { action }) => {
    if (action === 'GameWin') {
      if (appStore.getState().sound === 'ON') {
        const click = new Audio(soundGameWin);
        click.play();
      }

      const modal = new Modal({ parent: this });
      this.setChildren([modal]);
      setTimeout(() => {
        modal.show();
      }, 0);
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
    this.unsubscribes = null;
  }
}
