import { EventBus } from '../EventBus';

export enum ScreenOrientation {
  PORTRAIT = 'portrait',
  LANDSCAPE = 'landscape'
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface CanvasConfig {
  portrait: Dimensions;
  landscape: Dimensions;
}

const DEFAULT_CANVAS_CONFIG: CanvasConfig = {
  portrait: { width: 1080, height: 1920 },
  landscape: { width: 1920, height: 1080 }
};

export class LayoutManager {
  private static instance: LayoutManager;
  private currentOrientation: ScreenOrientation = ScreenOrientation.PORTRAIT;
  private canvasConfig: CanvasConfig = DEFAULT_CANVAS_CONFIG;

  private constructor() {
    this.detectOrientation();
  }

  public static getInstance(): LayoutManager {
    if (!LayoutManager.instance) {
      LayoutManager.instance = new LayoutManager();
    }
    return LayoutManager.instance;
  }

  private detectOrientation(): void {
    const isPortrait = window.innerHeight > window.innerWidth;
    this.currentOrientation = isPortrait 
      ? ScreenOrientation.PORTRAIT 
      : ScreenOrientation.LANDSCAPE;
  }

  public getOrientation(): ScreenOrientation {
    return this.currentOrientation;
  }

  public isPortrait(): boolean {
    return this.currentOrientation === ScreenOrientation.PORTRAIT;
  }

  public isLandscape(): boolean {
    return this.currentOrientation === ScreenOrientation.LANDSCAPE;
  }

  public getCanvasSize(): Dimensions {
    return this.isPortrait() 
      ? this.canvasConfig.portrait 
      : this.canvasConfig.landscape;
  }

  public getCanvasWidth(): number {
    return this.getCanvasSize().width;
  }

  public getCanvasHeight(): number {
    return this.getCanvasSize().height;
  }

  public getCenterX(): number {
    return this.getCanvasWidth() / 2;
  }

  public getCenterY(): number {
    return this.getCanvasHeight() / 2;
  }

  public getCenter(): Coordinates {
    return { x: this.getCenterX(), y: this.getCenterY() };
  }

  public updateOrientation(): void {
    const previousOrientation = this.currentOrientation;
    this.detectOrientation();
    
    if (previousOrientation !== this.currentOrientation) {
      EventBus.emit('orientation-change', this.currentOrientation);
    }
  }

  public setCanvasConfig(config: CanvasConfig): void {
    this.canvasConfig = config;
  }
}
