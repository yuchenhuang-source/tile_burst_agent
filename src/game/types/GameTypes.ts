export enum GameState {
  LOADING = 'loading',
  READY = 'ready',
  OPENING = 'opening',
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

export interface GameSettings {
  debug?: boolean;
  soundEnabled?: boolean;
  musicEnabled?: boolean;
}

export interface TileData {
  id: number;
  type: string;
  layer: number;
  gridX: number;
  gridY: number;
}

export interface SlotTileData {
  id: number;
  type: string;
  originalPosition: Coordinates;
  originalLayer: number;
}

export interface SlotData {
  index: number;
  tile: SlotTileData | null;
}

export interface TileStackState {
  tiles: TileData[];
  removedTileIds: number[];
}

export interface CollectionSlotState {
  slots: SlotData[];
  lastInsertedId: number | null;
}

export interface PropState {
  undoRemaining: number;
  shuffleRemaining: number;
  removeRemaining: number;
}

export interface StarState {
  count: number;
  pendingStars: number;
}

export interface TileExploreGameState {
  gameState: GameState;
  tileStack: TileStackState;
  collectionSlot: CollectionSlotState;
  props: PropState;
  stars: StarState;
  matchCount: number;
  isInputLocked: boolean;
  guideHandVisible: boolean;
}

export enum PropType {
  UNDO = 'undo',
  SHUFFLE = 'shuffle',
  REMOVE = 'remove'
}

export interface MatchResult {
  tiles: SlotTileData[];
  startIndex: number;
}

export interface TileClickResult {
  success: boolean;
  insertIndex: number;
  shiftedTiles: SlotTileData[];
  matchResult: MatchResult | null;
  isGameOver: boolean;
  isWin: boolean;
}

export interface UndoResult {
  success: boolean;
  tile: SlotTileData | null;
}

export interface ShuffleResult {
  success: boolean;
  newPositions: Array<{ id: number; layer: number; gridX: number; gridY: number }>;
}

export interface RemoveResult {
  success: boolean;
  removedTiles: SlotTileData[];
  starsEarned: number;
}

export type Orientation = 'portrait' | 'landscape';
