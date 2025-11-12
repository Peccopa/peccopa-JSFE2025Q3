import Store from './Store';

const initial = {
  gameMode: 'CLASSIC',
  screen: 'START',
  hasSave: false,
};

const appStore = new Store(initial);
export default appStore;
