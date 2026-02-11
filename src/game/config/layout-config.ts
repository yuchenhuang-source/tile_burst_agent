export const LayoutConfig = {
  portrait: {
    topBar: {
      x: 0.5,
      y: 0.05,
      starIconOffset: { x: -100, y: 0 },
      countOffset: { x: 0, y: 0 },
    },
    tileStack: {
      x: 0.5,
      y: 0.35,
    },
    collectionSlot: {
      x: 0.5,
      y: 0.7,
    },
    propButtons: {
      y: 0.82,
      spacing: 100,
      buttons: [
        { type: 'undo', xOffset: -100 },
        { type: 'shuffle', xOffset: 0 },
        { type: 'remove', xOffset: 100 },
      ],
    },
    shopButton: {
      x: 0.5,
      y: 0.93,
    },
    guideHand: {
      offset: { x: 30, y: 30 },
    },
  },

  landscape: {
    topBar: {
      x: 0.5,
      y: 0.08,
      starIconOffset: { x: -150, y: 0 },
      countOffset: { x: 0, y: 0 },
    },
    tileStack: {
      x: 0.5,
      y: 0.4,
    },
    collectionSlot: {
      x: 0.5,
      y: 0.75,
    },
    propButtons: {
      y: 0.88,
      spacing: 120,
      buttons: [
        { type: 'undo', xOffset: -120 },
        { type: 'shuffle', xOffset: 0 },
        { type: 'remove', xOffset: 120 },
      ],
    },
    shopButton: {
      x: 0.5,
      y: 0.95,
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
