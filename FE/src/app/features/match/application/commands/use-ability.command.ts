import type { BoardPosition, PlayerActionMessage, TargetRef } from '../../domain/player-action';
import type { PlayerActionCommand } from './player-action-command';

/**
 * GoF ConcreteCommand para la variante `USE_ABILITY` del wire BE
 * (`PlayerActionMessage.UseAbility`, #216).
 *
 * `targets` y `handDiscardCardId` son opcionales: solo los envía cuando la
 * habilidad lo requiere (e.g. Water Shuriken, #507).
 */
export class UseAbilityCommand implements PlayerActionCommand {
  readonly action: PlayerActionMessage;

  constructor(
    source: BoardPosition,
    abilityId: string,
    targets?: readonly TargetRef[],
    handDiscardCardId?: string,
  ) {
    this.action = {
      type: 'USE_ABILITY',
      source,
      abilityId,
      ...(targets?.length ? { targets } : {}),
      ...(handDiscardCardId ? { handDiscardCardId } : {}),
    };
  }

  execute(send: (action: PlayerActionMessage) => void): void {
    send(this.action);
  }
}
