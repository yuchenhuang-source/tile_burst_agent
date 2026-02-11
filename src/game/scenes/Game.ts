import { Scene } from 'phaser';
import { EventBus } from '../EventBus';
import { LayoutManager } from '../managers/LayoutManager';
import { AudioSystem, SoundTrigger } from '../audio/AudioSystem';

export class Game extends Scene {
  private layoutManager: LayoutManager;
  private audioSystem: AudioSystem;

  constructor() {
    super('Game');
    this.layoutManager = LayoutManager.getInstance();
    this.audioSystem = new AudioSystem();
  }

  create(): void {
    this.audioSystem.setScene(this);
    
    this.setupBackground();
    this.setupUI();
    this.setupInput();
    
    EventBus.emit('scene-ready', this);
  }

  private setupBackground(): void {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);
  }

  private setupUI(): void {
    const center = this.layoutManager.getCenter();
    
    this.add.text(center.x, center.y, 'Game Scene', {
      fontSize: '48px',
      color: '#ffffff'
    }).setOrigin(0.5);
    
    // TODO: Add your game UI elements here
  }

  private setupInput(): void {
    this.input.on('pointerdown', () => {
      this.audioSystem.playSound(SoundTrigger.CLICK);
    });
  }

  update(_time: number, _delta: number): void {
  }
}
