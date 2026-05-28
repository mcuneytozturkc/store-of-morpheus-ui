import { TaleType } from './tale-type.enum';

export const TaleTypeLabels: Record<TaleType, string> = {
  [TaleType.TRUE_STORY]: '📖 Gerçek Hikaye',
  [TaleType.BULLSHIT]: '🎪 Absürt Masal',
  [TaleType.STEREOTYPE]: '🎭 Klişe Ustası',
  [TaleType.DIRTY]: '🌶️ Cesur Hikaye',
  [TaleType.PICK_UP_STORY]: '✨ Flört Masalı',
  [TaleType.HORROR]: '👻 Korku Hikayesi',
  [TaleType.ROMANTIC]: '💌 Romantik Masal',
};

/** Kategori açıklamaları */
export const TaleTypeDescriptions: Record<TaleType, string> = {
  [TaleType.TRUE_STORY]: 'Gerçek hayattan ilham alan, belgesel tarzı masallar',
  [TaleType.BULLSHIT]: 'Mantıkla değil hayal gücüyle yazılmış absürt masallar',
  [TaleType.STEREOTYPE]: 'Klişeleri ustaca kullanan ve alt üst eden masallar',
  [TaleType.DIRTY]: 'Cesur, dobra ve sansürsüz yetişkin hikayeleri',
  [TaleType.PICK_UP_STORY]: 'Flört sanatını ve tanışma anlarını anlatan masallar',
  [TaleType.HORROR]: 'Geceleri uyutmayan korku ve gerilim masalları',
  [TaleType.ROMANTIC]: 'Kalbi ısıtan romantik masal ve aşk hikayeleri',
};
