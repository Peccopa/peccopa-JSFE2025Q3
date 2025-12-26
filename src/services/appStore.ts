import Store from '../core/Store';
import type { State } from '../types/store';

const initialState: State = {
  page: 'Login',
  userName: '',
  userSurname: '',
  logIn: false,
  level: 1,
  round: 1,
  step: 1,
  sound: true,
};

function normalizeState(state: State): State {
  if (state.logIn) return { ...state, page: 'Start' };
  if (!state.logIn) return { ...state, userName: '', userSurname: '' };
  return state;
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
