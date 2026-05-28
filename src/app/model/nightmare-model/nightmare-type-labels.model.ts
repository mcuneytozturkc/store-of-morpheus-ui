import { NightmareType } from './nightmare-type.enum';

export const NightmareTypeLabels: Record<NightmareType, string> = {
  [NightmareType.INCUBUS]: '👁 Karanlık Varlık',
  [NightmareType.DEATH]: '💀 Ölüm Gölgesi',
  [NightmareType.CHEATING]: '🖤 İhanet',
  [NightmareType.TORTURE]: '⛓ Kabus Labirenti',
  [NightmareType.TICKLING]: '🌀 Tuhaf Kabus',
  [NightmareType.REVERSE_SPICY]: '❄️ Dondurucu Gece',
};

/** Kategori açıklamaları */
export const NightmareTypeDescriptions: Record<NightmareType, string> = {
  [NightmareType.INCUBUS]: 'Karanlıktan gelen gizemli varlıkların kâbusu',
  [NightmareType.DEATH]: 'Ölüm ve yitirme temalı derin kâbuslar',
  [NightmareType.CHEATING]: 'İhanet ve aldatma temalı yoğun duygusal kâbuslar',
  [NightmareType.TORTURE]: 'Labirent ve çaresizlik içindeki kâbuslar',
  [NightmareType.TICKLING]: 'Tuhaf ve absürt kâbus senaryoları',
  [NightmareType.REVERSE_SPICY]: 'Soğuk, mesafeli ve dondurucu gecelerin kâbusu',
};
