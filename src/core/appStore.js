import Store from './Store';

const initial = {
  gameMode: 'CLASSIC',
  screen: 'START',
  prevScreen: 'START',
  hasSave: false,
  time: 0,
  sound: 'ON',
  theme: 'LIGHT',

  grid: [],
  score: 0,
  prevScore: 0,

  addNumsLimit: 10,
  addNumsUsed: 0,

  eraser: 'OFF',
  eraserLimit: 99,
  eraserUsed: 0,

  revertCount: 1,
  revertGrid: [],
  revertScore: 0,

  shuffleCount: 5,
};

const appStore = new Store(initial);
export default appStore;
