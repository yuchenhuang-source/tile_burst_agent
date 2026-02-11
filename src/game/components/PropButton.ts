import Phaser from 'phaser';
import { PropType } from '../types/GameTypes';
import { AnimationConfig, GameConfig } from '../config';
import { EventBus } from '../EventBus';

export class PropButton extends Phaser.GameObjects.Container {
  private propType: PropType;
  private buttonSprite: Phaser.GameObjects.Image;
  private countBg: Phaser.GameObjects.Image;
  private countText: Phaser.GameObjects.Text;
  private remainingUses: number;
  private isPressed: boolean;

  constructor(scene: Phaser.Scene, x: number, y: number, propType: PropType, texture: string) {
    super(scene, x, y);

    this.propType = propType;
    this.isPressed = false;

    const maxUses = this.getMaxUses();
    this.remainingUses = maxUses;

    this.buttonSprite = scene.add.image(0, 0, texture);
    this.add(this.buttonSprite);

    this.countBg = scene.add.image(25, 25, 'prop_count_bg');
    this.countBg.setScale(0.5);
    this.add(this.countBg);

    this.countText = scene.add.text(25, 25, maxUses.toString(), {
      fontFamily: GameConfig.fonts.propCount.fontFamily,
      fontSize: GameConfig.fonts.propCount.fontSize,
      color: GameConfig.fonts.propCount.color,
    });
    this.countText.setOrigin(0.5);
    this.add(this.countText);

    this.setSize(this.buttonSprite.width, this.buttonSprite.height);
    this.setInteractive();

    this.on('pointerdown', this.onPointerDown, this);
    this.on('pointerup', this.onPointerUp, this);
    this.on('pointerout', this.onPointerOut, this);

    scene.add.existing(this);
  }

  private getMaxUses(): number {
    switch (this.propType) {
      case PropType.UNDO:
        return GameConfig.props.undo.maxUses;
      case PropType.SHUFFLE:
        return GameConfig.props.shuffle.maxUses;
      case PropType.REMOVE:
        return GameConfig.props.remove.maxUses;
      default:
        return 0;
    }
  }

  getPropType(): PropType {
    return this.propType;
  }

  getRemainingUses(): number {
    return this.remainingUses;
  }

  setRemainingUses(count: number): void {
    this.remainingUses = count;
    this.countText.setText(count.toString());
  }

  canUse(): boolean {
    return this.remainingUses > 0;
  }

  private onPointerDown(): void {
    if (!this.canUse()) return;

    this.isPressed = true;
    const config = AnimationConfig.propButton;
    this.scene.tweens.add({
      targets: this,
      scaleX: config.pressScale,
      scaleY: config.pressScale,
      duration: config.pressDuration,
      ease: config.ease,
    });
  }

  private onPointerUp(): void {
    if (!this.isPressed) return;
    this.isPressed = false;

    this.scene.tweens.add({
      targets: this,
      scaleX: 1,
      scaleY: 1,
      duration: 100,
      ease: 'Quad.easeOut',
    });

    if (this.canUse()) {
      EventBus.emit('prop-button-clicked', this.propType);
    }
  }

  private onPointerOut(): void {
    if (!this.isPressed) return;
    this.isPressed = false;

    this.scene.tweens.add({
      targets: this,
      scaleX: 1,
      scaleY: 1,
      duration: 100,
      ease: 'Quad.easeOut',
    });
  }

  reset(): void {
    this.remainingUses = this.getMaxUses();
    this.countText.setText(this.remainingUses.toString());
  }

  destroy(fromScene?: boolean): void {
    this.off('pointerdown', this.onPointerDown, this);
    this.off('pointerup', this.onPointerUp, this);
    this.off('pointerout', this.onPointerOut, this);
    super.destroy(fromScene);
  }
}
