import { Scene } from 'phaser';
import { EventBus } from '../EventBus';

export enum GameState {
  LOADING = 'loading',
  READY = 'ready',
  PLAYING = 'playing',
  PAUSED = 'paused',
  LEVEL_COMPLETE = 'level_complete',
  GAME_COMPLETE = 'game_complete',
  GAME_OVER = 'game_over'
}

export interface GameFlowConfig {
  autoStart: boolean;
  allowPause: boolean;
  maxLevels: number;
}

const DEFAULT_CONFIG: GameFlowConfig = {
  autoStart: true,
  allowPause: true,
  maxLevels: 1
};

export type StateChangeCallback = (from: GameState, to: GameState) => void;

export class GameFlowController {
  private scene: Scene;
  private config: GameFlowConfig;
  private currentState: GameState = GameState.LOADING;
  private currentLevel: number = 1;
  private stateCallbacks: Map<GameState, StateChangeCallback[]> = new Map();
  private transitionCallbacks: StateChangeCallback[] = [];

  constructor(scene: Scene, config: Partial<GameFlowConfig> = {}) {
    this.scene = scene;
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  public initialize(): void {
    this.setState(GameState.READY);
    
    if (this.config.autoStart) {
      this.start();
    }
  }

  public start(): void {
    if (this.currentState === GameState.READY || this.currentState === GameState.PAUSED) {
      this.setState(GameState.PLAYING);
    }
  }

  public pause(): void {
    if (this.config.allowPause && this.currentState === GameState.PLAYING) {
      this.setState(GameState.PAUSED);
    }
  }

  public resume(): void {
    if (this.currentState === GameState.PAUSED) {
      this.setState(GameState.PLAYING);
    }
  }

  public completeLevel(): void {
    if (this.currentState !== GameState.PLAYING) return;

    this.setState(GameState.LEVEL_COMPLETE);

    if (this.currentLevel >= this.config.maxLevels) {
      this.scene.time.delayedCall(1000, () => {
        this.completeGame();
      });
    }
  }

  public nextLevel(): void {
    if (this.currentState !== GameState.LEVEL_COMPLETE) return;

    if (this.currentLevel < this.config.maxLevels) {
      this.currentLevel++;
      EventBus.emit('level-change', { level: this.currentLevel });
      this.setState(GameState.PLAYING);
    } else {
      this.completeGame();
    }
  }

  public completeGame(): void {
    this.setState(GameState.GAME_COMPLETE);
  }

  public gameOver(): void {
    this.setState(GameState.GAME_OVER);
  }

  public restart(): void {
    this.currentLevel = 1;
    EventBus.emit('level-change', { level: this.currentLevel });
    this.setState(GameState.READY);
    
    if (this.config.autoStart) {
      this.start();
    }
  }

  private setState(newState: GameState): void {
    const oldState = this.currentState;
    if (oldState === newState) return;

    this.currentState = newState;

    this.transitionCallbacks.forEach(cb => cb(oldState, newState));

    const callbacks = this.stateCallbacks.get(newState);
    if (callbacks) {
      callbacks.forEach(cb => cb(oldState, newState));
    }

    EventBus.emit('game-state-change', {
      from: oldState,
      to: newState,
      level: this.currentLevel
    });
  }

  public onStateChange(state: GameState, callback: StateChangeCallback): void {
    if (!this.stateCallbacks.has(state)) {
      this.stateCallbacks.set(state, []);
    }
    this.stateCallbacks.get(state)!.push(callback);
  }

  public onAnyStateChange(callback: StateChangeCallback): void {
    this.transitionCallbacks.push(callback);
  }

  public getState(): GameState {
    return this.currentState;
  }

  public getCurrentLevel(): number {
    return this.currentLevel;
  }

  public isPlaying(): boolean {
    return this.currentState === GameState.PLAYING;
  }

  public isPaused(): boolean {
    return this.currentState === GameState.PAUSED;
  }

  public isComplete(): boolean {
    return this.currentState === GameState.GAME_COMPLETE;
  }

  public setMaxLevels(maxLevels: number): void {
    this.config.maxLevels = maxLevels;
  }

  public destroy(): void {
    this.stateCallbacks.clear();
    this.transitionCallbacks = [];
  }
}
