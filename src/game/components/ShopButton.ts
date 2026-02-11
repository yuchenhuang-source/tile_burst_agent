import Phaser from 'phaser';
import { AnimationConfig } from '../config';
import { openStore } from '../../utils/download';

export class ShopButton extends Phaser.GameObjects.Container {
  private buttonSprite: Phaser.GameObjects.Image;
  private breatheTween: Phaser.Tweens.Tween | null;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.breatheTween = null;

    this.buttonSprite = scene.add.image(0, 0, 'shop_button');
    this.add(this.buttonSprite);

    this.setSize(this.buttonSprite.width, this.buttonSprite.height);
    this.setInteractive();

    this.on('pointerup', this.onPointerUp, this);

    this.startBreatheAnimation();

    scene.add.existing(this);
  }

  private startBreatheAnimation(): void {
    const config = AnimationConfig.shopButton;
    this.breatheTween = this.scene.tweens.add({
      targets: this,
      scaleX: config.breatheScale.max,
      scaleY: config.breatheScale.max,
      duration: config.breatheDuration,
      ease: config.ease,
      yoyo: true,
      repeat: -1,
    });
  }

  private onPointerUp(): void {
    openStore();
  }

  stopBreatheAnimation(): void {
    if (this.breatheTween) {
      this.breatheTween.stop();
      this.breatheTween = null;
    }
    this.setScale(1);
  }

  destroy(fromScene?: boolean): void {
    this.stopBreatheAnimation();
    this.off('pointerup', this.onPointerUp, this);
    super.destroy(fromScene);
  }
}
