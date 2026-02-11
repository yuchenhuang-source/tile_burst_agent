import { EventBus } from '../EventBus';

export enum EventPriority {
  LOWEST = 0,
  LOW = 1,
  NORMAL = 2,
  HIGH = 3,
  HIGHEST = 4
}

export interface EventListener {
  id: string;
  callback: Function;
  priority: EventPriority;
  once: boolean;
  context?: any;
}

export interface EventQueueItem {
  eventName: string;
  eventData: any;
  priority: EventPriority;
  timestamp: number;
  delay?: number;
}

export interface EventSystemConfig {
  enableQueue: boolean;
  maxQueueSize: number;
  enablePriority: boolean;
  debugMode: boolean;
}

const DEFAULT_CONFIG: EventSystemConfig = {
  enableQueue: true,
  maxQueueSize: 100,
  enablePriority: true,
  debugMode: false
};

export class EventSystem {
  private static instance: EventSystem;
  private config: EventSystemConfig;
  private listeners: Map<string, EventListener[]> = new Map();
  private eventQueue: EventQueueItem[] = [];
  private isProcessing: boolean = false;
  private listenerIdCounter: number = 0;

  private constructor(config: Partial<EventSystemConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  public static getInstance(config?: Partial<EventSystemConfig>): EventSystem {
    if (!EventSystem.instance) {
      EventSystem.instance = new EventSystem(config);
    }
    return EventSystem.instance;
  }

  public on(
    eventName: string,
    callback: Function,
    context?: any,
    priority: EventPriority = EventPriority.NORMAL
  ): string {
    const id = this.generateListenerId();
    const listener: EventListener = {
      id,
      callback,
      priority,
      once: false,
      context
    };

    this.addListener(eventName, listener);
    return id;
  }

  public once(
    eventName: string,
    callback: Function,
    context?: any,
    priority: EventPriority = EventPriority.NORMAL
  ): string {
    const id = this.generateListenerId();
    const listener: EventListener = {
      id,
      callback,
      priority,
      once: true,
      context
    };

    this.addListener(eventName, listener);
    return id;
  }

  public off(eventName: string, listenerId: string): boolean {
    const listeners = this.listeners.get(eventName);
    if (!listeners) return false;

    const index = listeners.findIndex(l => l.id === listenerId);
    if (index !== -1) {
      listeners.splice(index, 1);
      return true;
    }
    return false;
  }

  public emit(eventName: string, data?: any): void {
    if (this.config.enableQueue) {
      this.queueEvent(eventName, data, EventPriority.NORMAL);
      this.processQueue();
    } else {
      this.dispatchEvent(eventName, data);
    }
  }

  public emitImmediate(eventName: string, data?: any): void {
    this.dispatchEvent(eventName, data);
  }

  public emitDelayed(eventName: string, data: any, delay: number): void {
    setTimeout(() => {
      this.emit(eventName, data);
    }, delay);
  }

  private addListener(eventName: string, listener: EventListener): void {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, []);
    }

    const listeners = this.listeners.get(eventName)!;
    listeners.push(listener);

    if (this.config.enablePriority) {
      listeners.sort((a, b) => b.priority - a.priority);
    }
  }

  private queueEvent(eventName: string, data: any, priority: EventPriority): void {
    if (this.eventQueue.length >= this.config.maxQueueSize) {
      this.eventQueue.shift();
    }

    const item: EventQueueItem = {
      eventName,
      eventData: data,
      priority,
      timestamp: Date.now()
    };

    this.eventQueue.push(item);

    if (this.config.enablePriority) {
      this.eventQueue.sort((a, b) => b.priority - a.priority);
    }
  }

  private processQueue(): void {
    if (this.isProcessing || this.eventQueue.length === 0) return;

    this.isProcessing = true;

    while (this.eventQueue.length > 0) {
      const item = this.eventQueue.shift()!;
      this.dispatchEvent(item.eventName, item.eventData);
    }

    this.isProcessing = false;
  }

  private dispatchEvent(eventName: string, data: any): void {
    const listeners = this.listeners.get(eventName);
    if (!listeners || listeners.length === 0) return;

    const toRemove: string[] = [];

    for (const listener of listeners) {
      try {
        if (listener.context) {
          listener.callback.call(listener.context, data);
        } else {
          listener.callback(data);
        }

        if (listener.once) {
          toRemove.push(listener.id);
        }
      } catch (error) {
        console.error(`Error in event listener for ${eventName}:`, error);
      }
    }

    toRemove.forEach(id => this.off(eventName, id));

    EventBus.emit(eventName, data);
  }

  private generateListenerId(): string {
    return `listener_${++this.listenerIdCounter}_${Date.now()}`;
  }

  public removeAllListeners(eventName?: string): void {
    if (eventName) {
      this.listeners.delete(eventName);
    } else {
      this.listeners.clear();
    }
  }

  public getListenerCount(eventName: string): number {
    return this.listeners.get(eventName)?.length ?? 0;
  }

  public clearQueue(): void {
    this.eventQueue = [];
  }

  public destroy(): void {
    this.listeners.clear();
    this.eventQueue = [];
    this.isProcessing = false;
  }
}
