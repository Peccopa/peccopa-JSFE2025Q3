import Store from '../core/Store';
import type { State } from '../types/store';

const initialState: State = {
  page: 'Login',
  userName: '',
  userSurname: '',
  logIn: false,
  level: 1,
  round: 1,
  row: 1,
  sound: true,
  hint: true,
};

function normalizeState(state: State): State {
  const newState = { ...state, level: 1, round: 1, row: 1 };

  if (newState.logIn) return { ...newState, page: 'Start' };
  if (!newState.logIn) return { ...newState, userName: '', userSurname: '' };
  return newState;
}

function loadFromLocalStorage() {
  const data = localStorage.getItem('appStore');
  if (!data) return null;
  const state = JSON.parse(data);
  return normalizeState(state);
}

const currentState = loadFromLocalStorage() || structuredClone(initialState);
localStorage.setItem('appStore', JSON.stringify(currentState));
const appStore = new Store(initialState, currentState);

export default appStore;
