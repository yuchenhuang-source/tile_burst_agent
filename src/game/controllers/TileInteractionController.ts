import Phaser from 'phaser';
import { SlotTileData, PropType } from '../types/GameTypes';
import { TileStack, CollectionSlotUI, StarBar, Star, GuideHand } from '../components';
import { Tile } from '../components/Tile';
import { GameStateManager } from '../logic/GameStateManager';
import { GameConfig } from '../config';
import { EventBus } from '../EventBus';
import { openStore } from '../../utils/download';

export class TileInteractionController {
  private scene: Phaser.Scene;
  private tileStack: TileStack;
  private collectionSlot: CollectionSlotUI;
  private starBar: StarBar;
  private guideHand: GuideHand;
  private stateManager: GameStateManager;

  constructor(
    scene: Phaser.Scene,
    tileStack: TileStack,
    collectionSlot: CollectionSlotUI,
    starBar: StarBar,
    guideHand: GuideHand,
    stateManager: GameStateManager
  ) {
    this.scene = scene;
    this.tileStack = tileStack;
    this.collectionSlot = collectionSlot;
    this.starBar = starBar;
    this.guideHand = guideHand;
    this.stateManager = stateManager;

    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    EventBus.on('tile-clicked', this.handleTileClick, this);
    EventBus.on('prop-button-clicked', this.handlePropUse, this);
  }

  private async handleTileClick(tile: Tile): Promise<void> {
    if (this.stateManager.isInputLocked()) return;

    this.stateManager.hideGuideHand();
    this.guideHand.hide();

    const tileData = tile.getTileData();
    const originalPos = tile.getOriginalPosition();

    const slotTileData: SlotTileData = {
      id: tileData.id,
      type: tileData.type,
      originalPosition: originalPos,
      originalLayer: tileData.layer,
    };

    this.tileStack.removeTile(tileData.id);

    const insertResult = this.collectionSlot.getManager().findInsertIndex(tileData.type);
    const targetPos = this.collectionSlot.getSlotPosition(insertResult);

    await tile.playFlyToSlotAnimation(targetPos.x, targetPos.y);

    const tileSprite = this.scene.add.image(0, 0, `tile_${GameConfig.tile.types.indexOf(tileData.type)}`);
    tileSprite.setPosition(
      targetPos.x - this.collectionSlot.x,
      targetPos.y - this.collectionSlot.y
    );

    this.collectionSlot.insertTile(slotTileData, tileSprite);

    tile.setVisible(false);

    await this.checkMatch();

    if (this.collectionSlot.isFull()) {
      this.handleGameOver();
    }
  }

  private async checkMatch(): Promise<void> {
    const matchResult = this.collectionSlot.checkAndHandleMatch();

    if (matchResult.matched) {
      this.stateManager.setInputLocked(true);

      this.stateManager.incrementMatchCount();

      await this.spawnStars(matchResult.emptySlotIndices);

      this.stateManager.setInputLocked(false);

      if (this.stateManager.checkWinCondition()) {
        this.handleWin();
      }
    }
  }

  private async spawnStars(slotIndices: number[]): Promise<void> {
    const starTarget = this.starBar.getStarIconPosition();
    const promises: Promise<void>[] = [];

    slotIndices.forEach((slotIndex, i) => {
      const slotPos = this.collectionSlot.getSlotPosition(slotIndex);
      const star = new Star(this.scene, slotPos.x, slotPos.y);
      const delay = i * 100;

      promises.push(
        star.playFullAnimation(starTarget, delay).then(() => {
          this.starBar.addStars(1);
          this.starBar.playStarIconBounce();
        })
      );
    });

    await Promise.all(promises);
  }

  private handlePropUse(propType: PropType): void {
    if (this.stateManager.isInputLocked()) return;
    if (!this.stateManager.canUseProp(propType)) return;

    this.stateManager.hideGuideHand();
    this.guideHand.hide();

    switch (propType) {
      case PropType.UNDO:
        this.handleUndo();
        break;
      case PropType.SHUFFLE:
        this.handleShuffle();
        break;
      case PropType.REMOVE:
        this.handleRemove();
        break;
    }
  }

  private async handleUndo(): Promise<void> {
    const tile = this.collectionSlot.undoLast();
    if (!tile) return;

    this.stateManager.useProp('undo');

    this.tileStack.restoreTile(tile.id);

    const tileComponent = this.tileStack.getTileById(tile.id);
    if (tileComponent) {
      tileComponent.setVisible(true);
      tileComponent.setPosition(
        this.collectionSlot.getSlotPosition(0).x,
        this.collectionSlot.getSlotPosition(0).y
      );
      await tileComponent.playFlyBackAnimation(
        tile.originalPosition.x,
        tile.originalPosition.y
      );
    }
  }

  private handleShuffle(): void {
    this.stateManager.useProp('shuffle');
    this.tileStack.shuffleTiles();
  }

  private async handleRemove(): Promise<void> {
    const result = this.collectionSlot.findAndRemoveMatchingTiles();
    if (!result.removed) return;

    this.stateManager.useProp('remove');
    this.stateManager.setInputLocked(true);

    await this.spawnStars(result.emptySlotIndices);

    this.stateManager.setInputLocked(false);
  }

  private handleGameOver(): void {
    this.stateManager.setInputLocked(true);
    openStore();
  }

  private handleWin(): void {
    this.stateManager.setInputLocked(true);
    openStore();
  }

  destroy(): void {
    EventBus.off('tile-clicked', this.handleTileClick, this);
    EventBus.off('prop-button-clicked', this.handlePropUse, this);
  }
}
