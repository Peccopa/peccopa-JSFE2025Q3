export default class Store {
  #state; // это будет наше глобальное хранилище
  #listeners = new Set(); // уникальные функции, которые уведомляются об изменении state

  constructor(initialState = {}) {
    this.#state = { ...initialState };
  }

  getState() {
    return { ...this.#state };
  }

  setState(partialState) {
    this.#state = { ...this.#state, ...partialState };
    this.#notify(); // после изменения состояния (после setState)
  }

  subscribe(listener) {
    // а это мы добавляем колбэки
    if (typeof listener !== 'function')
      throw new Error('Listener must be a function');
    this.#listeners.add(listener); // в пачки с колбэками
    listener(this.getState()); // первый вызов после добавления с текущисм состоянием, инициализация так сказать
    return () => this.#listeners.delete(listener); // возвращает выражение (ключ) для дальнейшей работы с "отпиской"
  }

  #notify() {
    // типа оповещение попыщикофф
    [...this.#listeners].forEach((callback) => {
      //пробрасываем изменённое состояние по всем слушателям
      try {
        callback(this.getState()); // вызываем коллбэк с новым состоянмк
      } catch (err) {
        throw new Error(err); // бросаемся ошибками
      }
    });
  }
}
