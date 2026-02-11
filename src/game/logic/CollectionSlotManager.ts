import { SlotTileData, MatchResult } from '../types/GameTypes';
import { GameConfig } from '../config';

export class CollectionSlotManager {
  private slots: (SlotTileData | null)[];
  private insertHistory: number[];
  private maxSlots: number;
  private matchCount: number;

  constructor() {
    this.maxSlots = GameConfig.collectionSlot.maxSlots;
    this.matchCount = GameConfig.collectionSlot.matchCount;
    this.slots = new Array(this.maxSlots).fill(null);
    this.insertHistory = [];
  }

  getSlots(): (SlotTileData | null)[] {
    return [...this.slots];
  }

  getTiles(): SlotTileData[] {
    return this.slots.filter((s): s is SlotTileData => s !== null);
  }

  getSlotCount(): number {
    return this.getTiles().length;
  }

  isEmpty(): boolean {
    return this.getSlotCount() === 0;
  }

  isFull(): boolean {
    return this.getSlotCount() >= this.maxSlots;
  }

  findInsertIndex(type: string): number {
    const tiles = this.getTiles();
    
    if (tiles.length === 0) {
      return 0;
    }

    const lastSameTypeIndex = tiles.map((t, i) => ({ t, i }))
      .filter(({ t }) => t.type === type)
      .pop()?.i;

    if (lastSameTypeIndex !== undefined) {
      return lastSameTypeIndex + 1;
    }

    return tiles.length;
  }

  insertTile(tile: SlotTileData): { insertIndex: number; shiftedTiles: SlotTileData[] } {
    const insertIndex = this.findInsertIndex(tile.type);
    const tiles = this.getTiles();
    const shiftedTiles: SlotTileData[] = [];

    for (let i = tiles.length - 1; i >= insertIndex; i--) {
      shiftedTiles.unshift(tiles[i]);
    }

    tiles.splice(insertIndex, 0, tile);

    this.slots = new Array(this.maxSlots).fill(null);
    tiles.forEach((t, i) => {
      this.slots[i] = t;
    });

    this.insertHistory.push(tile.id);

    return { insertIndex, shiftedTiles };
  }

  checkMatch(): MatchResult | null {
    const tiles = this.getTiles();
    const typeCount: Record<string, { count: number; startIndex: number; tiles: SlotTileData[] }> = {};

    tiles.forEach((tile, index) => {
      if (!typeCount[tile.type]) {
        typeCount[tile.type] = { count: 0, startIndex: index, tiles: [] };
      }
      typeCount[tile.type].count++;
      typeCount[tile.type].tiles.push(tile);
    });

    for (const type in typeCount) {
      if (typeCount[type].count >= this.matchCount) {
        return {
          tiles: typeCount[type].tiles.slice(0, this.matchCount),
          startIndex: typeCount[type].startIndex,
        };
      }
    }

    return null;
  }

  removeMatchedTiles(matchResult: MatchResult): void {
    const matchedIds = new Set(matchResult.tiles.map(t => t.id));
    const remainingTiles = this.getTiles().filter(t => !matchedIds.has(t.id));

    this.slots = new Array(this.maxSlots).fill(null);
    remainingTiles.forEach((t, i) => {
      this.slots[i] = t;
    });

    this.insertHistory = this.insertHistory.filter(id => !matchedIds.has(id));
  }

  undoLast(): SlotTileData | null {
    if (this.insertHistory.length === 0) {
      return null;
    }

    const lastId = this.insertHistory.pop()!;
    const tiles = this.getTiles();
    const tileIndex = tiles.findIndex(t => t.id === lastId);

    if (tileIndex === -1) {
      return null;
    }

    const tile = tiles[tileIndex];
    tiles.splice(tileIndex, 1);

    this.slots = new Array(this.maxSlots).fill(null);
    tiles.forEach((t, i) => {
      this.slots[i] = t;
    });

    return tile;
  }

  findRemovableTiles(): SlotTileData[] | null {
    const tiles = this.getTiles();
    const typeCount: Record<string, SlotTileData[]> = {};

    tiles.forEach(tile => {
      if (!typeCount[tile.type]) {
        typeCount[tile.type] = [];
      }
      typeCount[tile.type].push(tile);
    });

    for (const type in typeCount) {
      if (typeCount[type].length >= this.matchCount) {
        return typeCount[type].slice(0, this.matchCount);
      }
    }

    return null;
  }

  removeTiles(tilesToRemove: SlotTileData[]): void {
    const removeIds = new Set(tilesToRemove.map(t => t.id));
    const remainingTiles = this.getTiles().filter(t => !removeIds.has(t.id));

    this.slots = new Array(this.maxSlots).fill(null);
    remainingTiles.forEach((t, i) => {
      this.slots[i] = t;
    });

    this.insertHistory = this.insertHistory.filter(id => !removeIds.has(id));
  }

  reset(): void {
    this.slots = new Array(this.maxSlots).fill(null);
    this.insertHistory = [];
  }
}
