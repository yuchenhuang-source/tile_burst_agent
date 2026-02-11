import { EventBus } from '../EventBus';
import { Scene } from 'phaser';

export enum SoundTrigger {
  CLICK = 'click',
  CORRECT = 'correct',
  ERROR = 'error',
  VICTORY = 'victory',
  LEVEL_COMPLETE = 'level_complete',
  BUTTON_CLICK = 'button_click'
}

export interface SoundPlayOptions {
  volume?: number;
  delay?: number;
  allowOverlap?: boolean;
}

export class AudioSystem {
  private scene: Scene | null = null;
  private isInitialized: boolean = false;
  private isMuted: boolean = false;
  private currentVolume: number = 1.0;
  
  private soundKeyMap: Map<SoundTrigger, string[]> = new Map([
    [SoundTrigger.CLICK, ['audio_click', 'audio-click']],
    [SoundTrigger.BUTTON_CLICK, ['audio_click', 'audio-click']],
    [SoundTrigger.CORRECT, ['audio_correct', 'audio-correct']],
    [SoundTrigger.ERROR, ['audio_error', 'audio-error']],
    [SoundTrigger.VICTORY, ['audio_victory', 'audio-victory']],
    [SoundTrigger.LEVEL_COMPLETE, ['audio_victory', 'audio-victory']],
  ]);

  constructor(scene?: Scene) {
    this.scene = scene || null;
    this.initialize();
  }
  
  public setScene(scene: Scene): void {
    this.scene = scene;
    if (!this.isInitialized) {
      this.initialize();
    }
  }

  private initialize(): void {
    try {
      this.isInitialized = true;
    } catch (error) {
      console.error('AudioSystem initialization failed:', error);
      throw error;
    }
  }

  public playSound(trigger: SoundTrigger, options: SoundPlayOptions = {}): boolean {
    if (!this.isInitialized || this.isMuted) {
      return false;
    }
    
    const soundKey = this.getSoundKeyForTrigger(trigger);
    if (!soundKey) {
      return false;
    }
    
    return this.playSoundByKey(soundKey, options);
  }

  public playSoundByKey(key: string, options: SoundPlayOptions = {}): boolean {
    if (!this.isInitialized || this.isMuted || !this.scene) {
      return false;
    }
    
    try {
      const playSound = () => {
        if (!this.scene!.cache.audio.exists(key)) {
          return false;
        }
        
        const volume = options.volume !== undefined 
          ? options.volume * this.currentVolume 
          : this.currentVolume;
        
        const soundConfig: Phaser.Types.Sound.SoundConfig = {
          volume: Math.max(0, Math.min(1, volume)),
          loop: false
        };
        
        if (options.allowOverlap) {
          this.scene!.sound.add(key, soundConfig).play();
        } else {
          this.scene!.sound.play(key, soundConfig);
        }
        
        return true;
      };
      
      if (options.delay && options.delay > 0) {
        this.scene.time.delayedCall(options.delay, playSound);
        return true;
      }
      
      return playSound();
    } catch (error) {
      console.error(`Failed to play sound: ${key}`, error);
      return false;
    }
  }

  private getSoundKeyForTrigger(trigger: SoundTrigger): string | null {
    const keys = this.soundKeyMap.get(trigger);
    if (!keys || keys.length === 0 || !this.scene) {
      return null;
    }
    
    for (const key of keys) {
      if (this.scene.cache.audio.exists(key)) {
        return key;
      }
    }
    
    return null;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    EventBus.emit('audio-mute-change', muted);
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public setVolume(volume: number): void {
    this.currentVolume = Math.max(0, Math.min(1, volume));
  }

  public getVolume(): number {
    return this.currentVolume;
  }

  public isSoundMuted(): boolean {
    return this.isMuted;
  }

  public destroy(): void {
    this.scene = null;
    this.isInitialized = false;
  }
}
