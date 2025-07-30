import { TaleType } from './tale-type.enum';

export const TaleTypeLabels: Record<TaleType, string> = {
  [TaleType.TRUE_STORY]: 'True Story',
  [TaleType.BULLSHIT]: 'Made Up',
  [TaleType.STEREOTYPE]: 'Stereotype',
  [TaleType.DIRTY]: 'Dirty',
  [TaleType.PICK_UP_STORY]: 'Pick Up Story',
  [TaleType.HORROR]: 'Horror',
  [TaleType.ROMANTIC]: 'Romance'
};
