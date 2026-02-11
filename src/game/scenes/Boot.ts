import { Scene } from 'phaser';

export class Boot extends Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    // TODO: Load essential assets for loading screen
    // this.load.image('loading-bg', 'assets/ui/loading-bg.png');
  }

  create(): void {
    this.scene.start('Preloader');
  }
}
