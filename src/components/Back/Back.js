import BaseComponent from '@/core/BaseComponent';
import styles from './Back.module';
import { dispatch } from '../../core/dispatcher';
import appStore from '../../core/appStore';

export default class Back extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.back],
      content: '<- Back to ...',
      attributes: { 'data-btn': 'back-btn' },
      parent,
    });

    this.handleClick = this.handleClick.bind(this);

    this.setListeners({
      click: this.handleClick,
    });
  }

  handleClick(event) {
    const prevScreen = appStore.getState().prevScreen;
    dispatch({
      type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
      from: 'Back',
      event,
    });
  }
}

// export default class Back extends BaseComponent {
//   constructor(parent) {
//     super({
//       element: 'div',
//       classes: [styles.back],
//       content: '<- Back to ...',
//       attributes: { 'data-btn': 'back-btn' },
//       listeners: {
//         click: (event) => {
//           const prevScreen = appStore.getState().prevScreen;
//           dispatch({
//             type: `screen_${prevScreen === 'GAME' ? 'GAME' : 'START'}`,
//             from: 'Back',
//             event,
//           });
//         },
//       },
//       parent,
//     });
//   }
// }
