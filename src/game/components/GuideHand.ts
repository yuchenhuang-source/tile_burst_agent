import Phaser from 'phaser';
import { Coordinates } from '../types/GameTypes';
import { AnimationConfig } from '../config';

export class GuideHand extends Phaser.GameObjects.Container {
  private handSprite: Phaser.GameObjects.Image;
  private bobTween: Phaser.Tweens.Tween | null;
  private targetPosition: Coordinates;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.bobTween = null;
    this.targetPosition = { x, y };

    this.handSprite = scene.add.image(0, 0, 'guide_hand');
    this.add(this.handSprite);

    scene.add.existing(this);
  }

  setTargetPosition(x: number, y: number, offsetX: number = 30, offsetY: number = 30): void {
    this.targetPosition = { x: x + offsetX, y: y + offsetY };
    this.setPosition(this.targetPosition.x, this.targetPosition.y);
  }

  startAnimation(): void {
    if (this.bobTween) return;

    const config = AnimationConfig.guideHand;
    const startY = this.y;

    this.bobTween = this.scene.tweens.add({
      targets: this,
      y: startY + config.bobDistance,
      duration: config.bobDuration,
      ease: config.ease,
      yoyo: true,
      repeat: -1,
    });
  }

  stopAnimation(): void {
    if (this.bobTween) {
      this.bobTween.stop();
      this.bobTween = null;
    }
  }

  show(): void {
    this.setVisible(true);
    this.startAnimation();
  }

  hide(): void {
    this.stopAnimation();
    this.setVisible(false);
  }

  destroy(fromScene?: boolean): void {
    this.stopAnimation();
    super.destroy(fromScene);
  }
}
