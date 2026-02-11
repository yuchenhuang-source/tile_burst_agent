import { Events } from 'phaser';

export const EventBus = new Events.EventEmitter();

export const EVENT_NAMES = {
  GAME_STATE_CHANGE: 'game-state-change',
  SCENE_CHANGE: 'scene-change',
  GAME_START: 'game-start',
  GAME_OVER: 'game-over',
  GAME_PAUSE: 'game-pause',
  GAME_RESUME: 'game-resume',
  SCORE_UPDATE: 'score-update',
  LEVEL_COMPLETE: 'level-complete',
  PLAY_SOUND: 'play-sound',
  PLAY_MUSIC: 'play-music',
  ORIENTATION_CHANGE: 'orientation-change',
  RESIZE: 'resize'
} as const;

export class EventBusUtils {
  static emitGameStateChange(state: string): void {
    EventBus.emit(EVENT_NAMES.GAME_STATE_CHANGE, state);
  }

  static emitSceneChange(sceneName: string): void {
    EventBus.emit(EVENT_NAMES.SCENE_CHANGE, sceneName);
  }

  static emitScoreUpdate(score: number): void {
    EventBus.emit(EVENT_NAMES.SCORE_UPDATE, score);
  }

  static emitPlaySound(soundKey: string, volume: number = 1): void {
    EventBus.emit(EVENT_NAMES.PLAY_SOUND, { soundKey, volume });
  }

  static emitOrientationChange(orientation: string): void {
    EventBus.emit(EVENT_NAMES.ORIENTATION_CHANGE, orientation);
  }

  static removeAllListeners(): void {
    EventBus.removeAllListeners();
  }

  static getListenerCount(eventName: string): number {
    return EventBus.listenerCount(eventName);
  }
}
