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

    default:
      return currentState;
  }
}
