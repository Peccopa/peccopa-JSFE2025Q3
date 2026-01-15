import type { State, Signal, StoreListener } from '../types/store';

export default class Store {
  #initialState: State;

  #currentState: State;

  #listeners: Set<StoreListener> = new Set();

  constructor(initialState: State, currentState: State) {
    this.#currentState = structuredClone(currentState);
    this.#initialState = structuredClone(initialState);
  }

  getState() {
    return structuredClone(this.#currentState);
  }

  getInitialState() {
    return structuredClone(this.#initialState);
  }

  setState(partialState: Partial<State>, signal: Signal) {
    this.#currentState = { ...this.#currentState, ...structuredClone(partialState) };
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
        action: 'STORE_INIT',
        payload: '',
      };
      this.#listeners.add(subscriber);
      subscriber(this.getState(), signal);
      return () => this.#listeners.delete(subscriber);
    });
  }
}
