export enum GameState {
  LOADING = 'loading',
  READY = 'ready',
  PLAYING = 'playing',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  GAME_OVER = 'game_over'
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface BoundingBox {
  position: Coordinates;
  size: Dimensions;
}

export interface GameConfig {
  debug?: boolean;
  soundEnabled?: boolean;
  musicEnabled?: boolean;
}
