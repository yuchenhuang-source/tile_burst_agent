import { TileData, Coordinates } from '../types/GameTypes';
import { GameConfig } from '../config';

export class TileStackManager {
  private tiles: TileData[];
  private removedTileIds: Set<number>;
  private tileWidth: number;
  private layerYOffset: number;
  private tileSpacing: number;

  constructor() {
    this.tiles = [];
    this.removedTileIds = new Set();
    this.tileWidth = GameConfig.tile.width;
    this.layerYOffset = GameConfig.stack.layerYOffset;
    this.tileSpacing = GameConfig.stack.tileSpacing;
  }

  initialize(tiles: TileData[]): void {
    this.tiles = [...tiles];
    this.removedTileIds.clear();
  }

  getTiles(): TileData[] {
    return this.tiles.filter(t => !this.removedTileIds.has(t.id));
  }

  getAllTiles(): TileData[] {
    return [...this.tiles];
  }

  getTileById(id: number): TileData | undefined {
    return this.tiles.find(t => t.id === id);
  }

  getTilesAtLayer(layer: number): TileData[] {
    return this.getTiles().filter(t => t.layer === layer);
  }

  getMaxLayer(): number {
    const activeTiles = this.getTiles();
    if (activeTiles.length === 0) return 0;
    return Math.max(...activeTiles.map(t => t.layer));
  }

  removeTile(tileId: number): void {
    this.removedTileIds.add(tileId);
  }

  restoreTile(tileId: number): void {
    this.removedTileIds.delete(tileId);
  }

  isTileRemoved(tileId: number): boolean {
    return this.removedTileIds.has(tileId);
  }

  isTileClickable(tile: TileData): boolean {
    if (this.removedTileIds.has(tile.id)) {
      return false;
    }

    const tilesAbove = this.getTiles().filter(t => 
      t.layer > tile.layer &&
      t.gridX === tile.gridX &&
      t.gridY === tile.gridY
    );

    return tilesAbove.length === 0;
  }

  getClickableTiles(): TileData[] {
    return this.getTiles().filter(t => this.isTileClickable(t));
  }

  getTileBrightness(tile: TileData): number {
    const brightness = GameConfig.stack.brightness;
    const layerIndex = tile.layer - 1;
    
    if (layerIndex >= 0 && layerIndex < brightness.length) {
      return brightness[layerIndex];
    }
    
    return 1.0;
  }

  getTilePosition(tile: TileData, baseX: number, baseY: number): Coordinates {
    const tilesPerLayer = GameConfig.stack.tilesPerLayer;
    
    const layerIndex = tile.layer - 1;
    const tilesInLayer = tilesPerLayer[layerIndex] || 1;
    
    const layerWidth = tilesInLayer * (this.tileWidth + this.tileSpacing) - this.tileSpacing;
    const startX = baseX - layerWidth / 2 + this.tileWidth / 2;
    
    const x = startX + tile.gridX * (this.tileWidth + this.tileSpacing);
    const y = baseY - (tile.layer - 1) * this.layerYOffset;

    return { x, y };
  }

  shuffle(): Array<{ id: number; layer: number; gridX: number; gridY: number }> {
    const activeTiles = this.getTiles();
    const positions: Array<{ layer: number; gridX: number; gridY: number }> = 
      activeTiles.map(t => ({ layer: t.layer, gridX: t.gridX, gridY: t.gridY }));

    for (let i = positions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    const newPositions: Array<{ id: number; layer: number; gridX: number; gridY: number }> = [];

    activeTiles.forEach((tile, index) => {
      const newPos = positions[index];
      const tileInArray = this.tiles.find(t => t.id === tile.id);
      if (tileInArray) {
        tileInArray.layer = newPos.layer;
        tileInArray.gridX = newPos.gridX;
        tileInArray.gridY = newPos.gridY;
        newPositions.push({
          id: tile.id,
          layer: newPos.layer,
          gridX: newPos.gridX,
          gridY: newPos.gridY,
        });
      }
    });

    return newPositions;
  }

  getTopLayerCenterTile(): TileData | null {
    const maxLayer = this.getMaxLayer();
    const topTiles = this.getTilesAtLayer(maxLayer);
    
    if (topTiles.length === 0) return null;
    
    topTiles.sort((a, b) => a.gridX - b.gridX);
    const middleIndex = Math.floor(topTiles.length / 2);
    
    return topTiles[middleIndex];
  }

  reset(): void {
    this.tiles = [];
    this.removedTileIds.clear();
  }
}
