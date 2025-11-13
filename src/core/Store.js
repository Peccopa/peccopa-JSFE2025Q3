export default class Store {
  #state; // это будет наше глобальное хранилище
  #listeners = new Set(); // уникальные функции, которые уведомляются об изменении state

  constructor(initialState = {}) {
    this.#state = { ...initialState };
  }

  getState() {
    return { ...this.#state };
  }

  setState(partialState, signal = {}) {
    this.#state = { ...this.#state, ...partialState };
    this.#notify(signal); // после изменения состояния (после setState)
  }

  subscribe(listeners) {
    // а это мы добавляем колбэки
    return listeners.map((listener) => {
      const signal = {};
      this.#listeners.add(listener);
      listener(this.getState(), signal); // первый вызов после добавления с текущисм состоянием, инициализация так сказать
      return () => this.#listeners.delete(listener); // возвращает выражение (ключ) для дальнейшей работы с "отпиской"
    });
    // в пачки с колбэками
  }

  #notify(signal) {
    // типа оповещение попыщикофф
    [...this.#listeners].forEach((listener) => {
      //пробрасываем изменённое состояние по всем слушателям
      try {
        listener(this.getState(), signal); // вызываем коллбэк с новым состоянмк
      } catch (err) {
        throw new Error(err); // бросаемся ошибками
      }
    });
  }
}
