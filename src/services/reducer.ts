import type { Signal, State } from '../types/store';

export default function reducer(state: State, signal: Signal) {
  const save = (s: {}) => {
    try {
      localStorage.setItem('appStore', JSON.stringify(s));
    } catch (e) {
      console.warn('Local Storage Save Error:', e);
    }
    return s;
  };

  const { action, payload } = signal;

  switch (action) {
    // USER INPUT
    case 'FIRST_NAME_INPUT_CHANGE':
      return save({ ...state, userName: payload });
    case 'SURNAME_INPUT_CHANGE':
      return save({ ...state, userSurname: payload });

    // SWITCH PAGES
    case 'SWITCH_TO_RULES_PAGE':
      return save({ ...state, page: 'Rules' });
    default:
      return state;
  }
}

// return save({ ...state, sound: !state.sound });
