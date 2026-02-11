import { Scene } from 'phaser';
import { GameConfig } from '../config';

export class Preloader extends Scene {
  constructor() {
    super('Preloader');
  }

  init(): void {
    const { width, height } = this.scale;
    
    const progressBar = this.add.rectangle(width / 2, height / 2, 400, 20);
    progressBar.setStrokeStyle(2, 0xffffff);
    
    const progressFill = this.add.rectangle(
      width / 2 - 198, 
      height / 2, 
      4, 
      16, 
      0xffffff
    );
    progressFill.setOrigin(0, 0.5);
    
    this.load.on('progress', (value: number) => {
      progressFill.width = 396 * value;
    });
  }

  preload(): void {
    const assets = GameConfig.assets;

    this.load.image('background', assets.images.background);
    this.load.image('top_bar', assets.images.topBar);
    this.load.image('star', assets.images.star);
    this.load.image('slot_bg', assets.images.slotBg);
    this.load.image('slot_frame', assets.images.slotFrame);
    this.load.image('shop_button', assets.images.shopButton);
    this.load.image('guide_hand', assets.images.guideHand);
    this.load.image('prop_count_bg', assets.images.propCountBg);
    this.load.image('prop_undo', assets.images.propUndo);
    this.load.image('prop_shuffle', assets.images.propShuffle);
    this.load.image('prop_remove', assets.images.propRemove);

    const tileTypes = GameConfig.tile.types;
    tileTypes.forEach((_, index) => {
      this.load.image(`tile_${index}`, `${assets.images.tilePrefix}${index}.png`);
    });

    this.load.audio('audio-click', assets.audio.click);
    this.load.audio('audio-match', assets.audio.match);
    this.load.audio('audio-undo', assets.audio.undo);
    this.load.audio('audio-shuffle', assets.audio.shuffle);
    this.load.audio('audio-remove', assets.audio.remove);
    this.load.audio('audio-bgm', assets.audio.bgm);
  }

  create(): void {
    this.scene.start('Game');
  }
}
