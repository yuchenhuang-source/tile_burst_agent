import { Scene } from 'phaser';
import { EventBus } from '../EventBus';
import { LayoutManager } from '../managers/LayoutManager';
import { AudioSystem, SoundTrigger } from '../audio/AudioSystem';
import { GameConfig, LayoutConfig } from '../config';
import { PropType } from '../types/GameTypes';
import { TileStack, CollectionSlotUI, StarBar, PropButton, ShopButton, GuideHand } from '../components';
import { TileInteractionController, PropController } from '../controllers';
import { GameStateManager } from '../logic/GameStateManager';
import { LevelGenerator } from '../logic/LevelGenerator';

export class Game extends Scene {
  private layoutManager: LayoutManager;
  private audioSystem: AudioSystem;
  
  private tileStack!: TileStack;
  private collectionSlot!: CollectionSlotUI;
  private starBar!: StarBar;
  private guideHand!: GuideHand;
  private shopButton!: ShopButton;
  private undoButton!: PropButton;
  private shuffleButton!: PropButton;
  private removeButton!: PropButton;
  
  private stateManager!: GameStateManager;
  private interactionController!: TileInteractionController;
  private propController!: PropController;

  constructor() {
    super('Game');
    this.layoutManager = LayoutManager.getInstance();
    this.audioSystem = new AudioSystem();
  }

  create(): void {
    this.audioSystem.setScene(this);
    this.stateManager = new GameStateManager();
    
    this.setupBackground();
    this.setupUI();
    this.setupGame();
    this.setupControllers();
    this.setupAudioTriggers();
    
    this.startGame();
    
    EventBus.emit('scene-ready', this);
  }

  private setupBackground(): void {
    const { width, height } = this.scale;
    
    if (this.textures.exists('background')) {
      const bg = this.add.image(width / 2, height / 2, 'background');
      bg.setDisplaySize(width, height);
    } else {
      this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);
    }
  }

  private setupUI(): void {
    const layout = this.getLayout();
    
    this.starBar = new StarBar(this, layout.starBar.x, layout.starBar.y);
    
    this.collectionSlot = new CollectionSlotUI(
      this,
      layout.collectionSlot.x,
      layout.collectionSlot.y
    );
    
    this.undoButton = new PropButton(
      this,
      layout.propButtons.undo.x,
      layout.propButtons.undo.y,
      PropType.UNDO,
      'prop_undo'
    );
    
    this.shuffleButton = new PropButton(
      this,
      layout.propButtons.shuffle.x,
      layout.propButtons.shuffle.y,
      PropType.SHUFFLE,
      'prop_shuffle'
    );
    
    this.removeButton = new PropButton(
      this,
      layout.propButtons.remove.x,
      layout.propButtons.remove.y,
      PropType.REMOVE,
      'prop_remove'
    );
    
    this.shopButton = new ShopButton(
      this,
      layout.shopButton.x,
      layout.shopButton.y
    );
    
    this.guideHand = new GuideHand(this, 0, 0);
    this.guideHand.setVisible(false);
  }

  private setupGame(): void {
    const layout = this.getLayout();
    
    this.tileStack = new TileStack(
      this,
      layout.tileStack.x,
      layout.tileStack.y
    );
    
    const tiles = LevelGenerator.generatePyramidLevel();
    this.tileStack.initialize(tiles);
  }

  private setupControllers(): void {
    this.interactionController = new TileInteractionController(
      this,
      this.tileStack,
      this.collectionSlot,
      this.starBar,
      this.guideHand,
      this.stateManager
    );
    
    this.propController = new PropController(
      this.undoButton,
      this.shuffleButton,
      this.removeButton
    );
  }

  private setupAudioTriggers(): void {
    EventBus.on('tile-clicked', () => {
      this.audioSystem.playSound(SoundTrigger.CLICK);
    });
    
    EventBus.on('prop-button-clicked', (propType: PropType) => {
      switch (propType) {
        case PropType.UNDO:
          this.audioSystem.playSound(SoundTrigger.UNDO);
          break;
        case PropType.SHUFFLE:
          this.audioSystem.playSound(SoundTrigger.SHUFFLE);
          break;
        case PropType.REMOVE:
          this.audioSystem.playSound(SoundTrigger.REMOVE);
          break;
      }
    });
  }

  private async startGame(): Promise<void> {
    this.stateManager.setInputLocked(true);
    
    await this.tileStack.playOpeningAnimation();
    
    const centerTile = this.tileStack.getTopLayerCenterTile();
    if (centerTile) {
      const pos = centerTile.getOriginalPosition();
      this.guideHand.setTargetPosition(pos.x + this.tileStack.x, pos.y + this.tileStack.y);
      this.guideHand.show();
    }
    
    this.stateManager.setInputLocked(false);
  }

  private getLayout() {
    const isPortrait = this.scale.height > this.scale.width;
    return isPortrait ? LayoutConfig.portrait : LayoutConfig.landscape;
  }

  update(_time: number, _delta: number): void {
  }

  shutdown(): void {
    this.interactionController?.destroy();
    this.propController?.destroy();
  }
}
