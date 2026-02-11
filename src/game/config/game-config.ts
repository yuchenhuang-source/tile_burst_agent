export const GameConfig = {
  tile: {
    types: ['tile_1', 'tile_2', 'tile_3', 'tile_4', 'tile_5', 'tile_6'],
    width: 80,
    height: 80,
  },

  stack: {
    layers: 3,
    tilesPerLayer: [9, 6, 3],
    layerYOffset: 30,
    tileSpacing: 0,
    brightness: [0.5, 0.75, 1.0],
  },

  collectionSlot: {
    maxSlots: 6,
    matchCount: 3,
  },

  props: {
    undo: {
      maxUses: 3,
    },
    shuffle: {
      maxUses: 2,
    },
    remove: {
      maxUses: 1,
    },
  },

  win: {
    targetMatches: 6,
  },

  assets: {
    images: {
      tiles: [
        'assets/images/tile_0.png',
        'assets/images/tile_1.png',
        'assets/images/tile_2.png',
        'assets/images/tile_3.png',
        'assets/images/tile_4.png',
        'assets/images/tile_5.png',
      ],
      tilePrefix: 'assets/images/tile_',
      slotFrame: 'assets/images/slot_frame.png',
      slotBg: 'assets/images/slot_bg.png',
      propUndo: 'assets/images/prop_undo.png',
      propShuffle: 'assets/images/prop_shuffle.png',
      propRemove: 'assets/images/prop_remove.png',
      propCountBg: 'assets/images/prop_count_bg.png',
      shopButton: 'assets/images/shop_button.png',
      background: 'assets/images/background.png',
      topBar: 'assets/images/top_bar.png',
      star: 'assets/images/star.png',
      guideHand: 'assets/images/guide_hand.png',
    },
    audio: {
      click: 'assets/audio/click.mp3',
      match: 'assets/audio/match.mp3',
      undo: 'assets/audio/undo.mp3',
      shuffle: 'assets/audio/shuffle.mp3',
      remove: 'assets/audio/remove.mp3',
      starCollect: 'assets/audio/star_collect.mp3',
      bgm: 'assets/audio/bgm.mp3',
    },
    spritesheet: {
      matchEffect: {
        path: 'assets/images/match_effect.png',
        frameWidth: 100,
        frameHeight: 100,
        frameCount: 8,
      },
    },
  },

  fonts: {
    starCount: {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
    },
    propCount: {
      fontFamily: 'Arial',
      fontSize: '20px',
      color: '#ffffff',
    },
  },

  level: {
    tiles: [] as Array<{ id: number; type: string; layer: number; gridX: number; gridY: number }>,
  },
};

export type GameConfigType = typeof GameConfig;
