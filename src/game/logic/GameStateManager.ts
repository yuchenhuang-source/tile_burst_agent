import { 
  GameState, 
  TileExploreGameState, 
  PropState, 
  StarState 
} from '../types/GameTypes';
import { GameConfig } from '../config';
import { EventBus } from '../EventBus';

export class GameStateManager {
  private state: TileExploreGameState;

  constructor() {
    this.state = this.createInitialState();
  }

  private createInitialState(): TileExploreGameState {
    return {
      gameState: GameState.LOADING,
      tileStack: {
        tiles: [],
        removedTileIds: [],
      },
      collectionSlot: {
        slots: [],
        lastInsertedId: null,
      },
      props: {
        undoRemaining: GameConfig.props.undo.maxUses,
        shuffleRemaining: GameConfig.props.shuffle.maxUses,
        removeRemaining: GameConfig.props.remove.maxUses,
      },
      stars: {
        count: 0,
        pendingStars: 0,
      },
      matchCount: 0,
      isInputLocked: false,
      guideHandVisible: true,
    };
  }

  getState(): TileExploreGameState {
    return { ...this.state };
  }

  getGameState(): GameState {
    return this.state.gameState;
  }

  setGameState(gameState: GameState): void {
    this.state.gameState = gameState;
    EventBus.emit('game-state-changed', gameState);
  }

  getProps(): PropState {
    return { ...this.state.props };
  }

  getStars(): StarState {
    return { ...this.state.stars };
  }

  getMatchCount(): number {
    return this.state.matchCount;
  }

  isInputLocked(): boolean {
    return this.state.isInputLocked;
  }

  setInputLocked(locked: boolean): void {
    this.state.isInputLocked = locked;
  }

  isGuideHandVisible(): boolean {
    return this.state.guideHandVisible;
  }

  hideGuideHand(): void {
    if (this.state.guideHandVisible) {
      this.state.guideHandVisible = false;
      EventBus.emit('guide-hand-hide');
    }
  }

  useProp(propType: 'undo' | 'shuffle' | 'remove'): boolean {
    const propKey = `${propType}Remaining` as keyof PropState;
    if (this.state.props[propKey] <= 0) {
      return false;
    }
    
    (this.state.props[propKey] as number)--;
    EventBus.emit('prop-used', { type: propType, remaining: this.state.props[propKey] });
    return true;
  }

  canUseProp(propType: 'undo' | 'shuffle' | 'remove'): boolean {
    const propKey = `${propType}Remaining` as keyof PropState;
    return this.state.props[propKey] > 0;
  }

  addStars(count: number): void {
    this.state.stars.count += count;
    EventBus.emit('stars-changed', this.state.stars.count);
  }

  incrementMatchCount(): void {
    this.state.matchCount++;
    EventBus.emit('match-count-changed', this.state.matchCount);
  }

  checkWinCondition(): boolean {
    return this.state.matchCount >= GameConfig.win.targetMatches;
  }

  reset(): void {
    this.state = this.createInitialState();
    EventBus.emit('game-reset');
  }
}
