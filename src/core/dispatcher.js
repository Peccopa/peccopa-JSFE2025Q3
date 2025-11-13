import appStore from './appStore';
import { appReducer } from './reducer';
// добрый вечер, я диспетчер, держите объект с типом действия
export function dispatch(signal) {
  // { type: 'SHOW_APP' }
  const newState = appReducer(appStore.getState(), signal); // вызов редюсера с текущим состоянием и объектом типа действия
  // редюсер колдует -> сморти редюсер

  appStore.setState(newState, signal); // присваивает новый объект состоянм
  //далее происходит оповещение подписоты
  // сложнаааааа
}
