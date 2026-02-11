import Phaser from 'phaser';
import { Coordinates } from '../types/GameTypes';
import { AnimationConfig } from '../config';

export class Star extends Phaser.GameObjects.Container {
  private starSprite: Phaser.GameObjects.Image;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.starSprite = scene.add.image(0, 0, 'star');
    this.starSprite.setScale(0);
    this.add(this.starSprite);

    scene.add.existing(this);
  }

  async playAppearAnimation(delay: number = 0): Promise<void> {
    return new Promise(resolve => {
      const config = AnimationConfig.star;

      this.scene.time.delayedCall(delay, () => {
        this.scene.tweens.add({
          targets: this.starSprite,
          scaleX: config.appearScale.to,
          scaleY: config.appearScale.to,
          duration: config.appearDuration,
          ease: 'Back.easeOut',
          onComplete: () => resolve(),
        });
      });
    });
  }

  async playFlyAnimation(target: Coordinates): Promise<void> {
    return new Promise(resolve => {
      const config = AnimationConfig.star;

      this.scene.tweens.add({
        targets: this,
        x: target.x,
        y: target.y,
        duration: config.flyDuration,
        ease: config.ease,
      });

      this.scene.tweens.add({
        targets: this.starSprite,
        scaleX: config.flyScale.peak,
        scaleY: config.flyScale.peak,
        duration: config.flyDuration / 2,
        ease: 'Quad.easeOut',
        yoyo: true,
        onComplete: () => resolve(),
      });
    });
  }

  async playFullAnimation(target: Coordinates, delay: number = 0): Promise<void> {
    await this.playAppearAnimation(delay);
    await this.playFlyAnimation(target);
    this.destroy();
  }
}
