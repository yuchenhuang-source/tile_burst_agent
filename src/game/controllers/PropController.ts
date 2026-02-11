import { PropType } from '../types/GameTypes';
import { PropButton } from '../components';
import { EventBus } from '../EventBus';

export class PropController {
  private undoButton: PropButton;
  private shuffleButton: PropButton;
  private removeButton: PropButton;

  constructor(
    undoButton: PropButton,
    shuffleButton: PropButton,
    removeButton: PropButton
  ) {
    this.undoButton = undoButton;
    this.shuffleButton = shuffleButton;
    this.removeButton = removeButton;

    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    EventBus.on('prop-used', this.handlePropUsed, this);
  }

  private handlePropUsed(data: { type: string; remaining: number }): void {
    switch (data.type) {
      case 'undo':
        this.undoButton.setRemainingUses(data.remaining);
        break;
      case 'shuffle':
        this.shuffleButton.setRemainingUses(data.remaining);
        break;
      case 'remove':
        this.removeButton.setRemainingUses(data.remaining);
        break;
    }
  }

  getButton(propType: PropType): PropButton {
    switch (propType) {
      case PropType.UNDO:
        return this.undoButton;
      case PropType.SHUFFLE:
        return this.shuffleButton;
      case PropType.REMOVE:
        return this.removeButton;
    }
  }

  reset(): void {
    this.undoButton.reset();
    this.shuffleButton.reset();
    this.removeButton.reset();
  }

  destroy(): void {
    EventBus.off('prop-used', this.handlePropUsed, this);
  }
}
