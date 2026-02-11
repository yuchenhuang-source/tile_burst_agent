import Phaser from 'phaser';
import { TileData, Coordinates } from '../types/GameTypes';
import { AnimationConfig } from '../config';
import { EventBus } from '../EventBus';

export class Tile extends Phaser.GameObjects.Container {
  private tileData: TileData;
  private sprite: Phaser.GameObjects.Image;
  private isClickable: boolean;
  private originalPosition: Coordinates;

  constructor(scene: Phaser.Scene, x: number, y: number, tileData: TileData, texture: string) {
    super(scene, x, y);

    this.tileData = tileData;
    this.originalPosition = { x, y };
    this.isClickable = false;

    this.sprite = scene.add.image(0, 0, texture);
    this.add(this.sprite);

    this.setSize(this.sprite.width, this.sprite.height);
    this.setInteractive();

    this.on('pointerdown', this.onPointerDown, this);
    this.on('pointerup', this.onPointerUp, this);
    this.on('pointerout', this.onPointerOut, this);

    scene.add.existing(this);
  }

  getTileData(): TileData {
    return this.tileData;
  }

  getId(): number {
    return this.tileData.id;
  }

  getType(): string {
    return this.tileData.type;
  }

  getLayer(): number {
    return this.tileData.layer;
  }

  getOriginalPosition(): Coordinates {
    return { ...this.originalPosition };
  }

  setOriginalPosition(x: number, y: number): void {
    this.originalPosition = { x, y };
  }

  setClickable(clickable: boolean): void {
    this.isClickable = clickable;
    if (clickable) {
      this.setInteractive();
    } else {
      this.disableInteractive();
    }
  }

  getIsClickable(): boolean {
    return this.isClickable;
  }

  setBrightness(brightness: number): void {
    const tint = Phaser.Display.Color.GetColor(
      Math.floor(255 * brightness),
      Math.floor(255 * brightness),
      Math.floor(255 * brightness)
    );
    this.sprite.setTint(tint);
  }

  private onPointerDown(): void {
    if (!this.isClickable) return;

    const config = AnimationConfig.tileClick;
    this.scene.tweens.add({
      targets: this,
      scaleX: config.liftScale,
      scaleY: config.liftScale,
      y: this.y + config.liftY,
      duration: config.liftDuration,
      ease: config.ease,
    });
  }

  private onPointerUp(): void {
    if (!this.isClickable) return;

    this.scene.tweens.killTweensOf(this);
    this.setScale(1);

    EventBus.emit('tile-clicked', this);
  }

  private onPointerOut(): void {
    if (!this.isClickable) return;

    this.scene.tweens.add({
      targets: this,
      scaleX: 1,
      scaleY: 1,
      y: this.originalPosition.y,
      duration: 100,
      ease: 'Quad.easeOut',
    });
  }

  playAppearAnimation(delay: number): Promise<void> {
    return new Promise(resolve => {
      const config = AnimationConfig.opening;
      this.setScale(config.scaleFrom);

      this.scene.tweens.add({
        targets: this,
        scaleX: config.scaleTo,
        scaleY: config.scaleTo,
        duration: config.scaleDuration,
        delay,
        ease: config.ease,
        onComplete: () => resolve(),
      });
    });
  }

  playFlyToSlotAnimation(targetX: number, targetY: number): Promise<void> {
    return new Promise(resolve => {
      const config = AnimationConfig.tileToSlot;

      this.scene.tweens.add({
        targets: this,
        x: targetX,
        y: targetY,
        duration: config.flyDuration,
        ease: config.ease,
        onComplete: () => {
          this.scene.tweens.add({
            targets: this,
            scaleX: config.bounceScale,
            scaleY: config.bounceScale,
            duration: config.bounceDuration / 2,
            ease: 'Quad.easeOut',
            yoyo: true,
            onComplete: () => resolve(),
          });
        },
      });
    });
  }

  playFlyBackAnimation(targetX: number, targetY: number): Promise<void> {
    return new Promise(resolve => {
      const config = AnimationConfig.undo;

      this.scene.tweens.add({
        targets: this,
        x: targetX,
        y: targetY,
        duration: config.flyDuration,
        ease: config.ease,
        onComplete: () => resolve(),
      });
    });
  }

  updatePosition(layer: number, gridX: number, gridY: number): void {
    this.tileData.layer = layer;
    this.tileData.gridX = gridX;
    this.tileData.gridY = gridY;
  }

  destroy(fromScene?: boolean): void {
    this.off('pointerdown', this.onPointerDown, this);
    this.off('pointerup', this.onPointerUp, this);
    this.off('pointerout', this.onPointerOut, this);
    super.destroy(fromScene);
  }
}
