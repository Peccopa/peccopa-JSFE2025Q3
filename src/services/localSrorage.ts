import type { State } from '../types/store';

const saveToLocalStorage = (state: State): State => {
  try {
    localStorage.setItem('appStore', JSON.stringify(state));
  } catch (error) {
    console.warn('Local Storage Save Error:', error);
  }
  return state;
};

export default saveToLocalStorage;
