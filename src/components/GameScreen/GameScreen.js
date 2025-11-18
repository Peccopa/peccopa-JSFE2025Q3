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
import soundGameLose from '@/assets/sounds/lose.mp3';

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

    ((this.AssistPanel = new AssistPanel(this)),
      this.setChildren([
        new InfoPanel(this),
        new ControlPanel({ parent: this }),
        this.AssistPanel,
        new GameGrid({ parent: this }),
        new Back({ parent: this }),
      ]));
  }

  handleShowOverlay = (state, { action }) => {
    if (action === 'GameWin' || action === 'GameLose') {
      const overlay = new Overlay({ parent: this });
      this.setChildren([overlay]);
      setTimeout(() => {
        overlay.show();
      }, 0);
    }
  };

  handleShowModal = (state, { action }) => {
    if (action === 'GameWin' || action === 'GameLose') {
      if (appStore.getState().sound === 'ON') {
        const click =
          action === 'GameWin'
            ? new Audio(soundGameWin)
            : new Audio(soundGameLose);
        click.play().catch((err) => {
          console.log('Audio blocked:', err);
        });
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
