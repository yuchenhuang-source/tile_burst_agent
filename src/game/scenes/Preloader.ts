import { Scene } from 'phaser';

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
    // TODO: Load game assets
    // Images
    // this.load.image('background', 'assets/images/background.png');
    
    // Audio
    // this.load.audio('audio-click', 'assets/audio/click.mp3');
    // this.load.audio('audio-correct', 'assets/audio/correct.mp3');
    // this.load.audio('audio-error', 'assets/audio/error.mp3');
    // this.load.audio('audio-victory', 'assets/audio/victory.mp3');
  }

  create(): void {
    this.scene.start('Game');
  }
}
