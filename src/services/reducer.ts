import UI_TEXT from '@/constants/uiText';
import type { Signal, States } from '../types/store';
import saveToLocalStorage from './localSrorage';

export default function reducer(states: States, signal: Signal) {
  const { action, payload } = signal;
  const { currentState, initialState } = states;

  switch (action) {
    case 'STORE_INIT':
      return saveToLocalStorage({ ...currentState });
    case 'STORE_RESET':
      return saveToLocalStorage({ ...currentState, ...initialState });

    case 'CLICK_TO_GARAGE_BUTTON':
      return saveToLocalStorage({ ...currentState, page: UI_TEXT.PAGES.GARAGE });
    case 'CLICK_TO_WINNERS_BUTTON':
      return saveToLocalStorage({ ...currentState, page: UI_TEXT.PAGES.WINNERS });

    default:
      return currentState;
  }
}
