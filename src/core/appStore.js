import Store from './Store';

const initial = {
  gameMode: 'CLASSIC',
  screen: 'GAME',
  prevScreen: 'START',
  hasSave: false,
  time: 0,
};

const appStore = new Store(initial);
export default appStore;
