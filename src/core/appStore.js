import Store from './Store';

const initial = {
  gameMode: 'CLASSIC',
  // screen: 'START',
  screen: 'GAME',
  hasSave: false,
};

const appStore = new Store(initial);
export default appStore;
