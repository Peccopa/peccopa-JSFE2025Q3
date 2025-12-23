import type { Signal, State } from '../types/store';

export default function reducer(state: State, signal: Signal) {
  const save = (s: {}) => {
    try {
      localStorage.setItem('appStore', JSON.stringify(s));
    } catch (e) {
      console.warn('LS SAVE ERROR:', e);
    }
    return s;
  };

  switch (signal.action) {
    case 'toggle_sound':
      return save({ ...state, sound: !state.sound });

    default:
      return state;
  }
}
