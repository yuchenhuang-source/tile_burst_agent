import { Scene } from 'phaser';
import { EventBus } from '../EventBus';
import { AudioSystem, SoundTrigger } from '../audio/AudioSystem';

export enum FeedbackType {
  SUCCESS = 'success',
  ERROR = 'error',
  CLICK = 'click',
  SELECT = 'select',
  LEVEL_COMPLETE = 'level_complete',
  GAME_COMPLETE = 'game_complete',
  WARNING = 'warning'
}

export interface VisualFeedbackConfig {
  enableHighlights: boolean;
  enableAnimations: boolean;
  enableParticles: boolean;
  animationDuration: number;
}

export interface AudioFeedbackConfig {
  enableSounds: boolean;
  masterVolume: number;
}

export interface HapticFeedbackConfig {
  enableVibration: boolean;
  successPattern: number[];
  errorPattern: number[];
  clickPattern: number[];
}

export interface FeedbackControllerConfig {
  visual: VisualFeedbackConfig;
  audio: AudioFeedbackConfig;
  haptic: HapticFeedbackConfig;
}

const DEFAULT_CONFIG: FeedbackControllerConfig = {
  visual: {
    enableHighlights: true,
    enableAnimations: true,
    enableParticles: false,
    animationDuration: 300
  },
  audio: {
    enableSounds: true,
    masterVolume: 1.0
  },
  haptic: {
    enableVibration: true,
    successPattern: [50],
    errorPattern: [100, 50, 100],
    clickPattern: [10]
  }
};

export class FeedbackController {
  private scene: Scene;
  private config: FeedbackControllerConfig;
  private audioSystem: AudioSystem;

  constructor(scene: Scene, audioSystem: AudioSystem, config: Partial<FeedbackControllerConfig> = {}) {
    this.scene = scene;
    this.audioSystem = audioSystem;
    this.config = this.mergeConfig(DEFAULT_CONFIG, config);
  }

  private mergeConfig(
    defaultConfig: FeedbackControllerConfig,
    customConfig: Partial<FeedbackControllerConfig>
  ): FeedbackControllerConfig {
    return {
      visual: { ...defaultConfig.visual, ...customConfig.visual },
      audio: { ...defaultConfig.audio, ...customConfig.audio },
      haptic: { ...defaultConfig.haptic, ...customConfig.haptic }
    };
  }

  public triggerFeedback(type: FeedbackType, target?: Phaser.GameObjects.GameObject): void {
    this.triggerVisualFeedback(type, target);
    this.triggerAudioFeedback(type);
    this.triggerHapticFeedback(type);
    
    EventBus.emit('feedback-triggered', { type, timestamp: Date.now() });
  }

  private triggerVisualFeedback(type: FeedbackType, target?: Phaser.GameObjects.GameObject): void {
    if (!this.config.visual.enableAnimations || !target) return;

    switch (type) {
      case FeedbackType.SUCCESS:
        this.playSuccessAnimation(target);
        break;
      case FeedbackType.ERROR:
        this.playErrorAnimation(target);
        break;
      case FeedbackType.CLICK:
      case FeedbackType.SELECT:
        this.playClickAnimation(target);
        break;
    }
  }

  private triggerAudioFeedback(type: FeedbackType): void {
    if (!this.config.audio.enableSounds) return;

    const soundMap: { [key in FeedbackType]?: SoundTrigger } = {
      [FeedbackType.SUCCESS]: SoundTrigger.CORRECT,
      [FeedbackType.ERROR]: SoundTrigger.ERROR,
      [FeedbackType.CLICK]: SoundTrigger.CLICK,
      [FeedbackType.SELECT]: SoundTrigger.CLICK,
      [FeedbackType.LEVEL_COMPLETE]: SoundTrigger.VICTORY,
      [FeedbackType.GAME_COMPLETE]: SoundTrigger.VICTORY
    };

    const trigger = soundMap[type];
    if (trigger) {
      this.audioSystem.playSound(trigger, { volume: this.config.audio.masterVolume });
    }
  }

  private triggerHapticFeedback(type: FeedbackType): void {
    if (!this.config.haptic.enableVibration) return;
    if (!navigator.vibrate) return;

    const patternMap: { [key in FeedbackType]?: number[] } = {
      [FeedbackType.SUCCESS]: this.config.haptic.successPattern,
      [FeedbackType.ERROR]: this.config.haptic.errorPattern,
      [FeedbackType.CLICK]: this.config.haptic.clickPattern,
      [FeedbackType.SELECT]: this.config.haptic.clickPattern
    };

    const pattern = patternMap[type];
    if (pattern) {
      try {
        navigator.vibrate(pattern);
      } catch (e) {
        // Vibration not supported
      }
    }
  }

  private playSuccessAnimation(target: Phaser.GameObjects.GameObject): void {
    this.scene.tweens.add({
      targets: target,
      scaleX: 1.1,
      scaleY: 1.1,
      duration: this.config.visual.animationDuration / 2,
      ease: 'Back.easeOut',
      yoyo: true
    });
  }

  private playErrorAnimation(target: Phaser.GameObjects.GameObject): void {
    const originalX = (target as any).x;
    this.scene.tweens.add({
      targets: target,
      x: originalX + 8,
      duration: 50,
      ease: 'Power2',
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        (target as any).x = originalX;
      }
    });
  }

  private playClickAnimation(target: Phaser.GameObjects.GameObject): void {
    this.scene.tweens.add({
      targets: target,
      scaleX: 0.95,
      scaleY: 0.95,
      duration: 50,
      ease: 'Power2',
      yoyo: true
    });
  }

  public setVisualEnabled(enabled: boolean): void {
    this.config.visual.enableAnimations = enabled;
  }

  public setAudioEnabled(enabled: boolean): void {
    this.config.audio.enableSounds = enabled;
  }

  public setHapticEnabled(enabled: boolean): void {
    this.config.haptic.enableVibration = enabled;
  }

  public destroy(): void {
    // Cleanup if needed
  }
}
