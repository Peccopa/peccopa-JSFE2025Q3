import type { Signal, State } from '../types/store';
import saveToLocalStorage from './localSrorage';

export default function reducer(state: State, signal: Signal) {
  const { action, payload } = signal;

  switch (action) {
    // USER INPUT
    case 'FIRST_NAME_INPUT_CHANGE':
      return saveToLocalStorage({ ...state, userName: payload });
    case 'SURNAME_INPUT_CHANGE':
      return saveToLocalStorage({ ...state, userSurname: payload });

    // SWITCH PAGES
    case 'SWITCH_TO_START_PAGE':
      return saveToLocalStorage({ ...state, page: 'Start' });
    case 'SWITCH_TO_GAME_PAGE':
      return saveToLocalStorage({ ...state, page: 'Game' });

    default:
      return state;
  }
}

// return save({ ...state, sound: !state.sound });
