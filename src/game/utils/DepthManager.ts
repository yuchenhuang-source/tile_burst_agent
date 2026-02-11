export class DepthManager {
  private static readonly BASE_DEPTH = {
    BACKGROUND: 0,
    GAME_OBJECTS: 10,
    UI_BACK: 50,
    UI_FRONT: 80,
    OVERLAY: 100,
    MODAL: 150,
    TOOLTIP: 200
  };
  
  private static readonly LAYER_INCREMENT = 10;

  public static getBackgroundDepth(): number {
    return this.BASE_DEPTH.BACKGROUND;
  }

  public static getGameObjectDepth(layer: number = 0): number {
    return this.BASE_DEPTH.GAME_OBJECTS + layer * this.LAYER_INCREMENT;
  }

  public static getUIBackDepth(layer: number = 0): number {
    return this.BASE_DEPTH.UI_BACK + layer * this.LAYER_INCREMENT;
  }

  public static getUIFrontDepth(layer: number = 0): number {
    return this.BASE_DEPTH.UI_FRONT + layer * this.LAYER_INCREMENT;
  }

  public static getOverlayDepth(layer: number = 0): number {
    return this.BASE_DEPTH.OVERLAY + layer * this.LAYER_INCREMENT;
  }

  public static getModalDepth(layer: number = 0): number {
    return this.BASE_DEPTH.MODAL + layer * this.LAYER_INCREMENT;
  }

  public static getTooltipDepth(layer: number = 0): number {
    return this.BASE_DEPTH.TOOLTIP + layer * this.LAYER_INCREMENT;
  }

  public static getCustomDepth(baseDepth: number, layer: number = 0): number {
    return baseDepth + layer * this.LAYER_INCREMENT;
  }
}
