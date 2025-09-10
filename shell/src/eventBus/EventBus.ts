import type { EventMap, EventName, Pattern } from "./types";

type Callback<T> = (payload: T) => void;
type AnyCallback = (payload: any, evt?: string) => void;

class EventBus {
  private listeners: { [K in EventName]?: Callback<any>[] } = {};
  private patternListeners: Record<Pattern, AnyCallback[]> = {};

  subscribe<K extends EventName>(event: K, cb: Callback<EventMap[K]>) {
    if (!this.listeners[event]) {
      this.listeners[event] = [] as Callback<EventMap[K]>[];
    }
    (this.listeners[event] as Callback<EventMap[K]>[]).push(cb);
    return () => this.unsubscribe(event, cb);
  }

  unsubscribe<K extends EventName>(event: K, cb: Callback<EventMap[K]>) {
    this.listeners[event] = (this.listeners[event] || []).filter(fn => fn !== cb);
  }

  subscribePattern(pattern: Pattern, cb: AnyCallback) {
    if (!this.patternListeners[pattern]) this.patternListeners[pattern] = [];
    this.patternListeners[pattern].push(cb);
    return () => {
      this.patternListeners[pattern] = (this.patternListeners[pattern] || []).filter(fn => fn !== cb);
    };
  }

  publish<K extends EventName>(event: K, payload: EventMap[K]) {
    (this.listeners[event] as Callback<EventMap[K]>[] | undefined)?.forEach(fn => {
      try { fn(payload); } catch (e) { console.error("listener error:", e); }
    });

    const matches = (pat: string, evt: string) => {
      if (pat.endsWith("*")) return evt.startsWith(pat.slice(0, -1));
      if (pat.startsWith(".")) return evt.endsWith(pat);
      return pat === evt;
    };

    Object.entries(this.patternListeners).forEach(([pat, cbs]) => {
      if (matches(pat, event)) {
        cbs.forEach(fn => {
          try { fn(payload, event); } catch (e) { console.error("pattern listener error:", e); }
        });
      }
    });
  }
}

export const eventBus = new EventBus();
export type { EventMap, EventName, Pattern };
