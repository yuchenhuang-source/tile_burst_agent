import Phaser from 'phaser';
import { TileData, Coordinates } from '../types/GameTypes';
import { Tile } from './Tile';
import { TileStackManager } from '../logic/TileStackManager';
import { AnimationConfig, GameConfig } from '../config';

export class TileStack extends Phaser.GameObjects.Container {
  private manager: TileStackManager;
  private tiles: Map<number, Tile>;
  private basePosition: Coordinates;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.manager = new TileStackManager();
    this.tiles = new Map();
    this.basePosition = { x: 0, y: 0 };

    scene.add.existing(this);
  }

  getManager(): TileStackManager {
    return this.manager;
  }

  initialize(tilesData: TileData[]): void {
    this.manager.initialize(tilesData);
    this.createTileSprites();
    this.updateAllTiles();
  }

  private createTileSprites(): void {
    this.tiles.forEach(tile => tile.destroy());
    this.tiles.clear();

    const allTiles = this.manager.getAllTiles();
    const tileTypes = GameConfig.tile.types;

    allTiles.forEach(tileData => {
      const position = this.manager.getTilePosition(tileData, this.basePosition.x, this.basePosition.y);
      const textureIndex = tileTypes.indexOf(tileData.type);
      const texture = `tile_${textureIndex >= 0 ? textureIndex : 0}`;

      const tile = new Tile(this.scene, position.x, position.y, tileData, texture);
      tile.setOriginalPosition(position.x, position.y);

      this.tiles.set(tileData.id, tile);
      this.add(tile);
    });

    this.sortTilesByDepth();
  }

  private sortTilesByDepth(): void {
    const sortedTiles = Array.from(this.tiles.values()).sort((a, b) => {
      return a.getLayer() - b.getLayer();
    });

    sortedTiles.forEach((tile) => {
      this.bringToTop(tile);
    });
  }

  updateAllTiles(): void {
    this.tiles.forEach((tile, id) => {
      const isRemoved = this.manager.isTileRemoved(id);
      tile.setVisible(!isRemoved);

      if (!isRemoved) {
        const tileData = this.manager.getTileById(id);
        if (tileData) {
          const clickable = this.manager.isTileClickable(tileData);
          tile.setClickable(clickable);

          const brightness = this.manager.getTileBrightness(tileData);
          tile.setBrightness(brightness);
        }
      }
    });
  }

  getTileById(id: number): Tile | undefined {
    return this.tiles.get(id);
  }

  removeTile(tileId: number): void {
    this.manager.removeTile(tileId);
    const tile = this.tiles.get(tileId);
    if (tile) {
      tile.setVisible(false);
    }
    this.updateAllTiles();
  }

  restoreTile(tileId: number): void {
    this.manager.restoreTile(tileId);
    const tile = this.tiles.get(tileId);
    if (tile) {
      tile.setVisible(true);
    }
    this.updateAllTiles();
  }

  getClickableTiles(): Tile[] {
    return this.manager.getClickableTiles()
      .map(data => this.tiles.get(data.id))
      .filter((tile): tile is Tile => tile !== undefined);
  }

  getTopLayerCenterTile(): Tile | null {
    const tileData = this.manager.getTopLayerCenterTile();
    if (!tileData) return null;
    return this.tiles.get(tileData.id) || null;
  }

  async playOpeningAnimation(): Promise<void> {
    const config = AnimationConfig.opening;
    const layers = GameConfig.stack.layers;

    for (let layer = 1; layer <= layers; layer++) {
      const tilesInLayer = this.manager.getTilesAtLayer(layer);
      const promises: Promise<void>[] = [];

      tilesInLayer.forEach((tileData, index) => {
        const tile = this.tiles.get(tileData.id);
        if (tile) {
          const delay = index * config.tileStagger;
          promises.push(tile.playAppearAnimation(delay));
        }
      });

      await Promise.all(promises);
      
      if (layer < layers) {
        await new Promise(resolve => setTimeout(resolve, config.layerDelay));
      }
    }
  }

  shuffleTiles(): void {
    const newPositions = this.manager.shuffle();

    newPositions.forEach(pos => {
      const tile = this.tiles.get(pos.id);
      if (tile) {
        tile.updatePosition(pos.layer, pos.gridX, pos.gridY);
        const newPos = this.manager.getTilePosition(
          { id: pos.id, type: '', layer: pos.layer, gridX: pos.gridX, gridY: pos.gridY },
          this.basePosition.x,
          this.basePosition.y
        );
        tile.setOriginalPosition(newPos.x, newPos.y);

        this.scene.tweens.add({
          targets: tile,
          x: newPos.x,
          y: newPos.y,
          duration: AnimationConfig.shuffle.duration,
          ease: AnimationConfig.shuffle.ease,
        });
      }
    });

    this.scene.time.delayedCall(AnimationConfig.shuffle.duration, () => {
      this.sortTilesByDepth();
      this.updateAllTiles();
    });
  }

  reset(): void {
    this.tiles.forEach(tile => tile.destroy());
    this.tiles.clear();
    this.manager.reset();
  }
}
