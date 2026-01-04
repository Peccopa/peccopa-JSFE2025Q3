import type { Signal, States } from '../types/store';
import saveToLocalStorage from './localSrorage';

export default function reducer(states: States, signal: Signal) {
  const { action, payload } = signal;
  const { currentState, initialState } = states;

  switch (action) {
    // USER INPUT
    case 'FIRST_NAME_INPUT_CHANGE':
      return saveToLocalStorage({ ...currentState, userName: payload });
    case 'SURNAME_INPUT_CHANGE':
      return saveToLocalStorage({ ...currentState, userSurname: payload });

    // SWITCH PAGES
    case 'SWITCH_TO_START_PAGE':
      return saveToLocalStorage({ ...currentState, page: 'Start' });
    case 'SWITCH_TO_GAME_PAGE':
      return saveToLocalStorage({ ...currentState, page: 'Game' });
    case 'SWITCH_TO_LOGIN_PAGE':
      return saveToLocalStorage({ ...currentState, page: 'Login' });

    // LOG IN/OUN
    case 'LOG_IN':
      return saveToLocalStorage({ ...currentState, logIn: true });
    case 'LOG_OUT':
      return saveToLocalStorage({ ...initialState });

    // CONTINUE BUTTON
    case 'NEXT_ROW':
      return saveToLocalStorage({ ...currentState, row: currentState.row + 1 });
    case 'NEXT_ROUND':
      return saveToLocalStorage({ ...currentState, row: 1, round: currentState.round + 1 });

    // SWITCHERS
    case 'SWITCH_TRANSLATE_HINT':
      return saveToLocalStorage({ ...currentState, hint: !currentState.hint });

    default:
      return currentState;
  }
}
