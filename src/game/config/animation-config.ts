export const AnimationConfig = {
  opening: {
    layerDelay: 200,
    tileStagger: 50,
    scaleDuration: 300,
    scaleFrom: 0.1,
    scaleTo: 1.0,
    ease: 'Back.easeOut',
  },

  tileClick: {
    liftDuration: 100,
    liftScale: 1.15,
    liftY: -20,
    ease: 'Quad.easeOut',
  },

  tileToSlot: {
    flyDuration: 300,
    ease: 'Quad.easeInOut',
    bounceScale: 1.1,
    bounceDuration: 150,
  },

  slotShift: {
    duration: 200,
    ease: 'Quad.easeOut',
  },

  match: {
    effectDuration: 500,
    frameRate: 16,
  },

  star: {
    appearDelay: 100,
    appearDuration: 200,
    appearScale: { from: 0, to: 1 },
    flyDuration: 400,
    flyScale: { peak: 1.2, end: 1.0 },
    ease: 'Quad.easeInOut',
    topBarBounce: {
      scale: 1.2,
      duration: 150,
    },
    countBounce: {
      scale: 1.3,
      duration: 150,
    },
  },

  undo: {
    flyDuration: 300,
    ease: 'Quad.easeInOut',
  },

  shuffle: {
    duration: 500,
    ease: 'Quad.easeInOut',
  },

  propButton: {
    pressScale: 1.15,
    pressDuration: 100,
    ease: 'Quad.easeOut',
  },

  shopButton: {
    breatheScale: { min: 0.95, max: 1.05 },
    breatheDuration: 1000,
    ease: 'Sine.easeInOut',
  },

  guideHand: {
    bobDistance: 10,
    bobDuration: 500,
    ease: 'Sine.easeInOut',
  },
};

export type AnimationConfigType = typeof AnimationConfig;
