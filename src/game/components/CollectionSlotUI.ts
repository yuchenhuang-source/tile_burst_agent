import Phaser from 'phaser';
import { SlotTileData, Coordinates } from '../types/GameTypes';
import { CollectionSlotManager } from '../logic/CollectionSlotManager';
import { AnimationConfig, GameConfig } from '../config';

export class CollectionSlotUI extends Phaser.GameObjects.Container {
  private manager: CollectionSlotManager;
  private slotSprites: Phaser.GameObjects.Image[];
  private tileSprites: Map<number, Phaser.GameObjects.Image>;
  private slotPositions: Coordinates[];

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.manager = new CollectionSlotManager();
    this.slotSprites = [];
    this.tileSprites = new Map();
    this.slotPositions = [];

    this.createSlots();
    scene.add.existing(this);
  }

  getManager(): CollectionSlotManager {
    return this.manager;
  }

  private createSlots(): void {
    const maxSlots = GameConfig.collectionSlot.maxSlots;
    const slotWidth = GameConfig.tile.width;
    const totalWidth = maxSlots * slotWidth;
    const startX = -totalWidth / 2 + slotWidth / 2;

    for (let i = 0; i < maxSlots; i++) {
      const slotX = startX + i * slotWidth;
      this.slotPositions.push({ x: slotX, y: 0 });

      const slot = this.scene.add.image(slotX, 0, 'slot_bg');
      slot.setAlpha(0.5);
      this.slotSprites.push(slot);
      this.add(slot);
    }
  }

  getSlotPosition(index: number): Coordinates {
    if (index >= 0 && index < this.slotPositions.length) {
      return {
        x: this.x + this.slotPositions[index].x,
        y: this.y + this.slotPositions[index].y,
      };
    }
    return { x: this.x, y: this.y };
  }

  insertTile(tile: SlotTileData, tileSprite: Phaser.GameObjects.Image): { insertIndex: number; shiftedTiles: SlotTileData[] } {
    const result = this.manager.insertTile(tile);

    this.tileSprites.set(tile.id, tileSprite);
    this.add(tileSprite);

    this.updateTilePositions(result.insertIndex, result.shiftedTiles);

    return result;
  }

  private updateTilePositions(_insertIndex: number, shiftedTiles: SlotTileData[]): void {
    const config = AnimationConfig.slotShift;

    shiftedTiles.forEach(shiftedTile => {
      const sprite = this.tileSprites.get(shiftedTile.id);
      if (sprite) {
        const tiles = this.manager.getTiles();
        const newIndex = tiles.findIndex(t => t.id === shiftedTile.id);
        if (newIndex >= 0) {
          const newPos = this.slotPositions[newIndex];
          this.scene.tweens.add({
            targets: sprite,
            x: newPos.x,
            y: newPos.y,
            duration: config.duration,
            ease: config.ease,
          });
        }
      }
    });
  }

  checkAndHandleMatch(): { matched: boolean; matchedTiles: SlotTileData[]; emptySlotIndices: number[] } {
    const matchResult = this.manager.checkMatch();

    if (!matchResult) {
      return { matched: false, matchedTiles: [], emptySlotIndices: [] };
    }

    const matchedTiles = matchResult.tiles;
    const startIndex = matchResult.startIndex;
    const emptySlotIndices = [startIndex, startIndex + 1, startIndex + 2];

    matchedTiles.forEach(tile => {
      const sprite = this.tileSprites.get(tile.id);
      if (sprite) {
        sprite.destroy();
        this.tileSprites.delete(tile.id);
      }
    });

    this.manager.removeMatchedTiles(matchResult);

    this.shiftRemainingTiles();

    return { matched: true, matchedTiles, emptySlotIndices };
  }

  private shiftRemainingTiles(): void {
    const config = AnimationConfig.slotShift;
    const tiles = this.manager.getTiles();

    tiles.forEach((tile, index) => {
      const sprite = this.tileSprites.get(tile.id);
      if (sprite) {
        const newPos = this.slotPositions[index];
        this.scene.tweens.add({
          targets: sprite,
          x: newPos.x,
          y: newPos.y,
          duration: config.duration,
          ease: config.ease,
        });
      }
    });
  }

  undoLast(): SlotTileData | null {
    const tile = this.manager.undoLast();

    if (tile) {
      const sprite = this.tileSprites.get(tile.id);
      if (sprite) {
        this.remove(sprite);
        this.tileSprites.delete(tile.id);
      }
      this.shiftRemainingTiles();
    }

    return tile;
  }

  findAndRemoveMatchingTiles(): { removed: boolean; removedTiles: SlotTileData[]; emptySlotIndices: number[] } {
    const tilesToRemove = this.manager.findRemovableTiles();

    if (!tilesToRemove) {
      return { removed: false, removedTiles: [], emptySlotIndices: [] };
    }

    const tiles = this.manager.getTiles();
    const emptySlotIndices: number[] = [];

    tilesToRemove.forEach(tile => {
      const index = tiles.findIndex(t => t.id === tile.id);
      if (index >= 0) {
        emptySlotIndices.push(index);
      }

      const sprite = this.tileSprites.get(tile.id);
      if (sprite) {
        sprite.destroy();
        this.tileSprites.delete(tile.id);
      }
    });

    this.manager.removeTiles(tilesToRemove);
    this.shiftRemainingTiles();

    return { removed: true, removedTiles: tilesToRemove, emptySlotIndices };
  }

  isFull(): boolean {
    return this.manager.isFull();
  }

  isEmpty(): boolean {
    return this.manager.isEmpty();
  }

  reset(): void {
    this.tileSprites.forEach(sprite => sprite.destroy());
    this.tileSprites.clear();
    this.manager.reset();
  }
}
