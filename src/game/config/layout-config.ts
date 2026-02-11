export const LayoutConfig = {
  portrait: {
    topBar: {
      x: 360,
      y: 60,
      starIconOffset: { x: -100, y: 0 },
      countOffset: { x: 0, y: 0 },
    },
    starBar: {
      x: 360,
      y: 60,
    },
    tileStack: {
      x: 360,
      y: 400,
    },
    collectionSlot: {
      x: 360,
      y: 850,
    },
    propButtons: {
      undo: { x: 200, y: 1000 },
      shuffle: { x: 360, y: 1000 },
      remove: { x: 520, y: 1000 },
    },
    shopButton: {
      x: 360,
      y: 1150,
    },
    guideHand: {
      offset: { x: 30, y: 30 },
    },
  },

  landscape: {
    topBar: {
      x: 640,
      y: 50,
      starIconOffset: { x: -150, y: 0 },
      countOffset: { x: 0, y: 0 },
    },
    starBar: {
      x: 640,
      y: 50,
    },
    tileStack: {
      x: 640,
      y: 280,
    },
    collectionSlot: {
      x: 640,
      y: 500,
    },
    propButtons: {
      undo: { x: 400, y: 620 },
      shuffle: { x: 640, y: 620 },
      remove: { x: 880, y: 620 },
    },
    shopButton: {
      x: 640,
      y: 700,
    },
    guideHand: {
      offset: { x: 40, y: 40 },
    },
  },

  scale: {
    minScale: 0.5,
    maxScale: 1.5,
    baseWidth: 720,
    baseHeight: 1280,
  },
};

export type LayoutConfigType = typeof LayoutConfig;
