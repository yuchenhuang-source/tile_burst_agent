import Phaser from 'phaser';
import { Coordinates } from '../types/GameTypes';
import { AnimationConfig, GameConfig } from '../config';

export class StarBar extends Phaser.GameObjects.Container {
  private barSprite: Phaser.GameObjects.Image;
  private starIcon: Phaser.GameObjects.Image;
  private countText: Phaser.GameObjects.Text;
  private starCount: number;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);

    this.starCount = 0;

    this.barSprite = scene.add.image(0, 0, 'top_bar');
    this.add(this.barSprite);

    this.starIcon = scene.add.image(-100, 0, 'star');
    this.add(this.starIcon);

    this.countText = scene.add.text(0, 0, '0', {
      fontFamily: GameConfig.fonts.starCount.fontFamily,
      fontSize: GameConfig.fonts.starCount.fontSize,
      color: GameConfig.fonts.starCount.color,
    });
    this.countText.setOrigin(0.5);
    this.add(this.countText);

    scene.add.existing(this);
  }

  getStarIconPosition(): Coordinates {
    return {
      x: this.x + this.starIcon.x,
      y: this.y + this.starIcon.y,
    };
  }

  getCount(): number {
    return this.starCount;
  }

  setCount(count: number): void {
    this.starCount = count;
    this.countText.setText(count.toString());
  }

  addStars(count: number): void {
    this.starCount += count;
    this.countText.setText(this.starCount.toString());
    this.playCountBounce();
  }

  playStarIconBounce(): void {
    const config = AnimationConfig.star.topBarBounce;
    this.scene.tweens.add({
      targets: this.starIcon,
      scaleX: config.scale,
      scaleY: config.scale,
      duration: config.duration,
      ease: 'Quad.easeOut',
      yoyo: true,
    });
  }

  private playCountBounce(): void {
    const config = AnimationConfig.star.countBounce;
    this.scene.tweens.add({
      targets: this.countText,
      scaleX: config.scale,
      scaleY: config.scale,
      duration: config.duration,
      ease: 'Quad.easeOut',
      yoyo: true,
    });
  }

  reset(): void {
    this.starCount = 0;
    this.countText.setText('0');
  }
}
