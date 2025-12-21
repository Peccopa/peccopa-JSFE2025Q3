import type { State, Signal, StoreListener } from '../types/store';

export default class Store {
  #state: State;

  #listeners: Set<StoreListener> = new Set();

  constructor(initialState: State) {
    this.#state = structuredClone(initialState);
  }

  getState() {
    return structuredClone(this.#state);
  }

  setState(partialState: Partial<State>, signal: Signal) {
    this.#state = { ...this.#state, ...structuredClone(partialState) };
    this.notify(signal);
  }

  notify(signal: Signal) {
    [...this.#listeners].forEach((listener) => {
      listener(this.getState(), signal);
    });
  }

  subscribe(subscribers: StoreListener[]): Array<() => void> {
    return subscribers.map((subscriber) => {
      const signal: Signal = {
        action: 'init',
        from: 'store',
      };
      this.#listeners.add(subscriber);
      subscriber(this.getState(), signal);
      return () => this.#listeners.delete(subscriber);
    });
  }
}
