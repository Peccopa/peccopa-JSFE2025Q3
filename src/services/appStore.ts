import UI_TEXT from '@/constants/uiText';
import Store from '../core/store';
import type { State } from '../types/store';
import { APP_CONSTANTS } from '@/constants/constants';

const initialState: State = {
  page: UI_TEXT.PAGES.GARAGE,
  garage: [{ name: UI_TEXT.CARS.DEFAULT, color: '#000000', id: 1 }],
  counter: {
    garageCarsCount: APP_CONSTANTS.GARAGE_CARS_COUNT,
    garagePagesCount: APP_CONSTANTS.GARAGE_PAGES_COUNT,
    garageCurrentPage: APP_CONSTANTS.GARAGE_CURRENT_PAGE,
    winnersCarsCount: APP_CONSTANTS.WINNERS_CARS_COUNT,
    winnersPagesCount: APP_CONSTANTS.WINNERS_PAGES_COUNT,
    winnersCurrentPage: APP_CONSTANTS.WINNERS_CURRENT_PAGE,
  },
};

function normalizeState(state: State): State {
  const newState = { ...state };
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
