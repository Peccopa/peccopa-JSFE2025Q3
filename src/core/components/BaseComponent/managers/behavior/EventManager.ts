import type { DOMElement, ListenersMap } from '../../BaseComponent.types';

export default class EventManager {
  private element: DOMElement | null;
  private listeners: Array<{ event: string; handler: EventListener }> = [];
  private subscriptions: (() => void)[] = [];

  constructor(element: DOMElement | null) {
    this.element = element;
  }

  public add(listeners: ListenersMap): this {
    Object.entries(listeners).forEach(([event, handler]) => {
      this.element?.addEventListener(event, handler);
      if (
        !this.listeners.some((listener) => {
          listener.event === event && listener.handler === handler;
        })
      ) {
        this.listeners.push({ event, handler });
      }
    });

    return this;
  }

  public removeAll(): this {
    this.listeners.forEach(({ event, handler }) => {
      this.element?.removeEventListener(event, handler);
    });
    this.listeners = [];

    return this;
  }

  addSubscriptions(unsubscribe: (() => void) | (() => void)[]): this {
    const list = Array.isArray(unsubscribe) ? unsubscribe : [unsubscribe];
    this.subscriptions.push(...list);
    return this;
  }

  public clearSubscriptions(): this {
    this.subscriptions.forEach((unsubscribe) => {
      try {
        unsubscribe();
      } catch (error) {
        console.error('Subscription cleanup failed', error);
      }
    });

    this.subscriptions = [];
    return this;
  }

  public destroy(): void {
    this.removeAll();
    this.clearSubscriptions();
  }
}
