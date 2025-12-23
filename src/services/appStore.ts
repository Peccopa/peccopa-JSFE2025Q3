import Store from '../core/Store';
import type { State } from '../types/store';

const initial: State = {
  page: 'Login',
  userName: '',
  userSurname: '',
  level: 1,
  round: 1,
  sound: true,
};

function loadFromLocalStorage() {
  try {
    const raw = localStorage.getItem('appStore');
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (typeof data !== 'object' || data === null) return null;
    return data;
  } catch (err) {
    console.warn("Couldn't load localStorage", err);
    return null;
  }
}

const saved = loadFromLocalStorage();
// const appStore = new Store(saved || initial); // prod
const appStore = new Store(initial); // dev

if (!saved) {
  localStorage.setItem('appStore', JSON.stringify(appStore.getState()));
}

export default appStore;
