import Store from './Store';

const initial = {
  gameMode: 'CLASSIC',
  screen: 'GAME',
  prevScreen: 'START',
  hasSave: false,
  time: 0,
  sound: 'ON',
  theme: 'LIGHT',

  grid: [],
  score: 0,
};

const appStore = new Store(initial);
export default appStore;
