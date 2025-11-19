import Store from './Store';

const initial = {
  gameMode: 'CLASSIC',
  screen: 'START',
  prevScreen: 'START',
  saveGame: {},
  time: 0,
  sound: 'ON',
  theme: 'LIGHT',

  grid: [],
  score: 0,
  prevScore: 0,

  addNumsLimit: 10,
  addNumsUsed: 0,

  eraser: 'OFF',
  eraserLimit: 5,
  eraserUsed: 0,

  hints: 0,

  revertCount: 1,
  revertGrid: [],
  revertScore: 0,

  shuffleCount: 5,

  gameStatus: 'INGAME',

  steps: 0,

  results: [{}],
};

// --- Пытаемся загрузить сохранение ---
function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem('appStore');
    if (!raw) return null;

    const data = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;

    return data;
  } catch (err) {
    console.warn('Не удалось загрузить localStorage', err);
    return null;
  }
}

// --- Выбираем initial ---
const saved = loadFromLocalStorage();
const appStore = new Store(saved || initial);

// --- Выбор цветовой темы для всего приложения ---
document.documentElement.setAttribute('data-theme', appStore.getState().theme);

// --- Первичная запись ---
if (!saved) {
  localStorage.setItem('appStore', JSON.stringify(appStore.getState()));
}

export default appStore;
