import { TileData } from '../types/GameTypes';
import { GameConfig } from '../config';

export class LevelGenerator {
  static generatePyramidLevel(): TileData[] {
    const tiles: TileData[] = [];
    const layers = GameConfig.stack.layers;
    const tilesPerLayer = GameConfig.stack.tilesPerLayer;
    const tileTypes = GameConfig.tile.types;
    
    const typePool: string[] = [];
    let totalTiles = tilesPerLayer.reduce((sum, count) => sum + count, 0);
    
    const typesNeeded = Math.ceil(totalTiles / 3);
    for (let i = 0; i < typesNeeded; i++) {
      const type = tileTypes[i % tileTypes.length];
      typePool.push(type, type, type);
    }

    while (typePool.length > totalTiles) {
      typePool.pop();
    }

    for (let i = typePool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [typePool[i], typePool[j]] = [typePool[j], typePool[i]];
    }

    let tileId = 0;
    let poolIndex = 0;

    for (let layer = 1; layer <= layers; layer++) {
      const layerIndex = layer - 1;
      const tilesInLayer = tilesPerLayer[layerIndex];

      for (let gridX = 0; gridX < tilesInLayer; gridX++) {
        tiles.push({
          id: tileId++,
          type: typePool[poolIndex++],
          layer,
          gridX,
          gridY: 0,
        });
      }
    }

    return tiles;
  }

  static generateFromConfig(): TileData[] {
    if (GameConfig.level.tiles.length > 0) {
      return GameConfig.level.tiles.map(t => ({ ...t }));
    }
    return this.generatePyramidLevel();
  }
}
