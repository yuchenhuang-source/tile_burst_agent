import { Scene } from 'phaser';

export class AnimationManager {
  private scene: Scene;
  private activeAnimations: Map<string, Phaser.Tweens.Tween[]> = new Map();
  private animIdCounter: number = 0;

  constructor(scene: Scene) {
    this.scene = scene;
  }

  public createEntranceAnimation(
    target: Phaser.GameObjects.GameObject,
    delay: number = 0,
    duration: number = 500
  ): Promise<void> {
    return new Promise((resolve) => {
      const targetObj = target as any;
      targetObj.setAlpha(0);
      targetObj.setScale(0.8);
      
      const animId = this.generateAnimId();
      const animations: Phaser.Tweens.Tween[] = [];
      
      const alphaAnim = this.scene.tweens.add({
        targets: target,
        alpha: 1,
        duration: duration,
        delay: delay,
        ease: 'Back.easeOut'
      });
      
      const scaleAnim = this.scene.tweens.add({
        targets: target,
        scaleX: 1,
        scaleY: 1,
        duration: duration,
        delay: delay,
        ease: 'Back.easeOut',
        onComplete: () => {
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      animations.push(alphaAnim, scaleAnim);
      this.activeAnimations.set(animId, animations);
    });
  }

  public createScoreAnimation(target: Phaser.GameObjects.GameObject): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      
      const anim = this.scene.tweens.add({
        targets: target,
        scaleX: 1.2,
        scaleY: 1.2,
        duration: 300,
        ease: 'Back.easeOut',
        yoyo: true,
        onComplete: () => {
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      this.activeAnimations.set(animId, [anim]);
    });
  }

  public createLevelTransition(
    targets: Phaser.GameObjects.GameObject[],
    direction: 'out' | 'in' = 'out'
  ): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      const animations: Phaser.Tweens.Tween[] = [];
      const targetAlpha = direction === 'out' ? 0 : 1;
      
      let completedCount = 0;
      
      targets.forEach((target, index) => {
        const anim = this.scene.tweens.add({
          targets: target,
          alpha: targetAlpha,
          duration: 500,
          delay: index * 100,
          ease: 'Quad.easeInOut',
          onComplete: () => {
            completedCount++;
            if (completedCount === targets.length) {
              this.cleanupAnimation(animId);
              resolve();
            }
          }
        });
        animations.push(anim);
      });
      
      this.activeAnimations.set(animId, animations);
    });
  }

  public createErrorShake(target: Phaser.GameObjects.GameObject): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      const originalX = (target as any).x;
      
      const anim = this.scene.tweens.add({
        targets: target,
        x: originalX + 10,
        duration: 50,
        ease: 'Power2',
        yoyo: true,
        repeat: 5,
        onComplete: () => {
          (target as any).x = originalX;
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      this.activeAnimations.set(animId, [anim]);
    });
  }

  public fadeOutElements(elements: Phaser.GameObjects.GameObject[], duration: number = 400): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      const validElements = elements.filter(el => el && el.active);
      
      if (validElements.length === 0) {
        resolve();
        return;
      }
      
      const anim = this.scene.tweens.add({
        targets: validElements,
        alpha: 0,
        duration: duration,
        ease: 'Quad.easeInOut',
        onComplete: () => {
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      this.activeAnimations.set(animId, [anim]);
    });
  }

  public fadeInElements(elements: Phaser.GameObjects.GameObject[], duration: number = 400): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      const validElements = elements.filter(el => el && el.active);
      
      if (validElements.length === 0) {
        resolve();
        return;
      }
      
      validElements.forEach(el => {
        if ('setAlpha' in el) {
          (el as any).setAlpha(0);
        }
      });
      
      const anim = this.scene.tweens.add({
        targets: validElements,
        alpha: 1,
        duration: duration,
        ease: 'Quad.easeInOut',
        onComplete: () => {
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      this.activeAnimations.set(animId, [anim]);
    });
  }

  public createPulseAnimation(target: Phaser.GameObjects.GameObject, scale: number = 1.1): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      
      const anim = this.scene.tweens.add({
        targets: target,
        scaleX: scale,
        scaleY: scale,
        duration: 200,
        ease: 'Sine.easeInOut',
        yoyo: true,
        onComplete: () => {
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      this.activeAnimations.set(animId, [anim]);
    });
  }

  public createBounceAnimation(target: Phaser.GameObjects.GameObject): Promise<void> {
    return new Promise((resolve) => {
      const animId = this.generateAnimId();
      const originalY = (target as any).y;
      
      const anim = this.scene.tweens.add({
        targets: target,
        y: originalY - 20,
        duration: 300,
        ease: 'Bounce.easeOut',
        yoyo: true,
        onComplete: () => {
          this.cleanupAnimation(animId);
          resolve();
        }
      });
      
      this.activeAnimations.set(animId, [anim]);
    });
  }

  public stopAllAnimations(): void {
    this.activeAnimations.forEach((animations) => {
      animations.forEach(anim => {
        if (anim && anim.destroy) {
          anim.destroy();
        }
      });
    });
    this.activeAnimations.clear();
  }

  private generateAnimId(): string {
    return `anim_${++this.animIdCounter}_${Date.now()}`;
  }

  private cleanupAnimation(animId: string): void {
    this.activeAnimations.delete(animId);
  }

  public destroy(): void {
    this.stopAllAnimations();
  }
}
