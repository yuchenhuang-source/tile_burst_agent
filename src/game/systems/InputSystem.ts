import { Scene } from 'phaser';

export enum InputType {
  POINTER = 'pointer',
  KEYBOARD = 'keyboard',
  GESTURE = 'gesture'
}

export enum InputEventType {
  POINTER_DOWN = 'pointer_down',
  POINTER_MOVE = 'pointer_move',
  POINTER_UP = 'pointer_up',
  POINTER_OUT = 'pointer_out',
  KEY_DOWN = 'key_down',
  KEY_UP = 'key_up'
}

export enum InputDevice {
  MOUSE = 'mouse',
  TOUCH = 'touch',
  KEYBOARD = 'keyboard'
}

export enum PointerState {
  IDLE = 'idle',
  DOWN = 'down',
  DRAGGING = 'dragging',
  HOVERING = 'hovering'
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface InputEventData {
  type: InputEventType;
  device: InputDevice;
  timestamp: number;
  position?: Coordinates;
  previousPosition?: Coordinates;
  velocity?: Coordinates;
  button?: number;
  key?: string;
  keyCode?: number;
  modifiers?: {
    shift: boolean;
    ctrl: boolean;
    alt: boolean;
    meta: boolean;
  };
}

export interface PointerInfo {
  id: number;
  state: PointerState;
  position: Coordinates;
  startPosition: Coordinates;
  previousPosition: Coordinates;
  velocity: Coordinates;
  isDown: boolean;
  downTime: number;
  upTime: number;
}

export type InputCallback = (data: InputEventData) => void;

export class InputSystem {
  private scene: Scene;
  private pointers: Map<number, PointerInfo> = new Map();
  private callbacks: Map<InputEventType, InputCallback[]> = new Map();
  private isEnabled: boolean = true;

  constructor(scene: Scene) {
    this.scene = scene;
    this.setupInputListeners();
  }

  private setupInputListeners(): void {
    this.scene.input.on('pointerdown', this.handlePointerDown, this);
    this.scene.input.on('pointermove', this.handlePointerMove, this);
    this.scene.input.on('pointerup', this.handlePointerUp, this);
    this.scene.input.on('pointerout', this.handlePointerOut, this);
    
    if (this.scene.input.keyboard) {
      this.scene.input.keyboard.on('keydown', this.handleKeyDown, this);
      this.scene.input.keyboard.on('keyup', this.handleKeyUp, this);
    }
  }

  private handlePointerDown(pointer: Phaser.Input.Pointer): void {
    if (!this.isEnabled) return;
    
    const info: PointerInfo = {
      id: pointer.id,
      state: PointerState.DOWN,
      position: { x: pointer.x, y: pointer.y },
      startPosition: { x: pointer.x, y: pointer.y },
      previousPosition: { x: pointer.x, y: pointer.y },
      velocity: { x: 0, y: 0 },
      isDown: true,
      downTime: Date.now(),
      upTime: 0
    };
    
    this.pointers.set(pointer.id, info);
    this.emit(InputEventType.POINTER_DOWN, this.createEventData(pointer, InputEventType.POINTER_DOWN));
  }

  private handlePointerMove(pointer: Phaser.Input.Pointer): void {
    if (!this.isEnabled) return;
    
    const info = this.pointers.get(pointer.id);
    if (info) {
      info.previousPosition = { ...info.position };
      info.position = { x: pointer.x, y: pointer.y };
      info.velocity = {
        x: pointer.x - info.previousPosition.x,
        y: pointer.y - info.previousPosition.y
      };
      
      if (info.isDown) {
        info.state = PointerState.DRAGGING;
      }
    }
    
    this.emit(InputEventType.POINTER_MOVE, this.createEventData(pointer, InputEventType.POINTER_MOVE));
  }

  private handlePointerUp(pointer: Phaser.Input.Pointer): void {
    if (!this.isEnabled) return;
    
    const info = this.pointers.get(pointer.id);
    if (info) {
      info.state = PointerState.IDLE;
      info.isDown = false;
      info.upTime = Date.now();
    }
    
    this.emit(InputEventType.POINTER_UP, this.createEventData(pointer, InputEventType.POINTER_UP));
  }

  private handlePointerOut(pointer: Phaser.Input.Pointer): void {
    if (!this.isEnabled) return;
    this.emit(InputEventType.POINTER_OUT, this.createEventData(pointer, InputEventType.POINTER_OUT));
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (!this.isEnabled) return;
    
    const data: InputEventData = {
      type: InputEventType.KEY_DOWN,
      device: InputDevice.KEYBOARD,
      timestamp: Date.now(),
      key: event.key,
      keyCode: event.keyCode,
      modifiers: {
        shift: event.shiftKey,
        ctrl: event.ctrlKey,
        alt: event.altKey,
        meta: event.metaKey
      }
    };
    
    this.emit(InputEventType.KEY_DOWN, data);
  }

  private handleKeyUp(event: KeyboardEvent): void {
    if (!this.isEnabled) return;
    
    const data: InputEventData = {
      type: InputEventType.KEY_UP,
      device: InputDevice.KEYBOARD,
      timestamp: Date.now(),
      key: event.key,
      keyCode: event.keyCode,
      modifiers: {
        shift: event.shiftKey,
        ctrl: event.ctrlKey,
        alt: event.altKey,
        meta: event.metaKey
      }
    };
    
    this.emit(InputEventType.KEY_UP, data);
  }

  private createEventData(pointer: Phaser.Input.Pointer, type: InputEventType): InputEventData {
    const info = this.pointers.get(pointer.id);
    
    return {
      type,
      device: pointer.wasTouch ? InputDevice.TOUCH : InputDevice.MOUSE,
      timestamp: Date.now(),
      position: { x: pointer.x, y: pointer.y },
      previousPosition: info?.previousPosition,
      velocity: info?.velocity,
      button: pointer.button
    };
  }

  public on(eventType: InputEventType, callback: InputCallback): void {
    if (!this.callbacks.has(eventType)) {
      this.callbacks.set(eventType, []);
    }
    this.callbacks.get(eventType)!.push(callback);
  }

  public off(eventType: InputEventType, callback: InputCallback): void {
    const callbacks = this.callbacks.get(eventType);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index !== -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  private emit(eventType: InputEventType, data: InputEventData): void {
    const callbacks = this.callbacks.get(eventType);
    if (callbacks) {
      callbacks.forEach(cb => cb(data));
    }
  }

  public setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }

  public getPointerInfo(pointerId: number): PointerInfo | undefined {
    return this.pointers.get(pointerId);
  }

  public destroy(): void {
    this.scene.input.off('pointerdown', this.handlePointerDown, this);
    this.scene.input.off('pointermove', this.handlePointerMove, this);
    this.scene.input.off('pointerup', this.handlePointerUp, this);
    this.scene.input.off('pointerout', this.handlePointerOut, this);
    
    if (this.scene.input.keyboard) {
      this.scene.input.keyboard.off('keydown', this.handleKeyDown, this);
      this.scene.input.keyboard.off('keyup', this.handleKeyUp, this);
    }
    
    this.callbacks.clear();
    this.pointers.clear();
  }
}
