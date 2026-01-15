import UI_TEXT from '@/constants/uiText';
import type { Signal, States } from '../types/store';
import saveToLocalStorage from './localSrorage';

export default function reducer(states: States, signal: Signal) {
  const { action, payload } = signal;
  const { currentState, initialState } = states;

  switch (action) {
    case 'FIRST_NAME_INPUT_CHANGE':
      return saveToLocalStorage({ ...currentState, userName: payload });
    case 'SURNAME_INPUT_CHANGE':
      return saveToLocalStorage({ ...currentState, userSurname: payload });

    case 'SWITCH_TO_START_PAGE':
      return saveToLocalStorage({ ...currentState, page: UI_TEXT.PAGES.START });
    case 'SWITCH_TO_GAME_PAGE':
      return saveToLocalStorage({ ...currentState, page: UI_TEXT.PAGES.GAME });
    case 'SWITCH_TO_LOGIN_PAGE':
      return saveToLocalStorage({ ...currentState, page: UI_TEXT.PAGES.LOGIN });

    case 'LOG_IN':
      return saveToLocalStorage({ ...currentState, logIn: true });
    case 'LOG_OUT':
      return saveToLocalStorage({ ...initialState });

    case 'NEXT_ROW':
      return saveToLocalStorage({ ...currentState, row: currentState.row + 1 });
    case 'NEXT_ROUND':
      return saveToLocalStorage({ ...currentState, row: 1, round: currentState.round + 1 });

    case 'SWITCH_TRANSLATE_HINT':
      return saveToLocalStorage({ ...currentState, hint: !currentState.hint });

    default:
      return currentState;
  }
}
