import BaseComponent from '@/core/BaseComponent';
import styles from './Score.module';
import appStore from '../../../../core/appStore';
import { dispatch } from '../../../../core/dispatcher';

export default class Score extends BaseComponent {
  constructor(parent) {
    super({
      element: 'div',
      classes: [styles.score],
      content: `${appStore.getState().score}/100`,
      parent,
    });

    this.unsubscribes = appStore.subscribe([this.handleCheckScore]);
  }

  handleCheckScore = (state, { from }) => {
    if (
      from === 'Grid' ||
      from === 'Add' ||
      from === 'Eraser' ||
      from === 'Revert' ||
      from === 'Shuffle'
    ) {
      const { score, grid } = appStore.getState();
      const isAllCellsEmpty = grid.every((c) => c.value === '');
      const isGridLength50 = grid.length >= 50 * 9;

      this.setContent(`${score}/100`);

      // условия победы
      if (score >= 100 || isAllCellsEmpty) {
        dispatch({ type: 'gameStatus_WIN', from: 'Score', action: 'GameWin' });
      }

      // условия поражения
      if (isGridLength50) {
        dispatch({
          type: 'gameStatus_LOSE',
          from: 'Score',
          action: 'GameLose',
        });
      }

      const ap = this.parent.parent.AssistPanel.children;
      const arr = [ap[0], ap[1], ap[2], ap[4]];
      const isEmpty = arr.every((e) => {
        return parseInt(e.children[0].element.textContent) === 0;
      });

      if (isEmpty) {
        dispatch({
          type: 'gameStatus_LOSE',
          from: 'Score',
          action: 'GameLose',
        });
      }
    }
  };

  onUnmount() {
    this.unsubscribes?.forEach((u) => u());
  }
}
