import { DreamType } from "./dream-type.enum";

export const DreamTypeLabels: Record<DreamType, string> = {
  [DreamType.ROMANCE]: '💜 Aşk Rüyası',
  [DreamType.SCI_FI]: '🚀 Fütüristik',
  [DreamType.COMEDY]: '😄 Komedi',
  [DreamType.SPICY]: '🔥 Ateşli Gece',
  [DreamType.SPORTIVE]: '⚡ Sportif',
  [DreamType.HEROIC]: '⚔️ Epik',
};

/** Kategori açıklamaları — kart veya filtre panelinde tooltip olarak kullanılabilir */
export const DreamTypeDescriptions: Record<DreamType, string> = {
  [DreamType.ROMANCE]: 'Kalbi ısıtan romantik rüyalar',
  [DreamType.SCI_FI]: 'Geleceğin dünyasında geçen bilim-kurgu rüyaları',
  [DreamType.COMEDY]: 'Güldüren, eğlendiren absürt rüyalar',
  [DreamType.SPICY]: 'Tutku dolu, yoğun duygusal rüyalar',
  [DreamType.SPORTIVE]: 'Zafer, rekabet ve heyecan dolu rüyalar',
  [DreamType.HEROIC]: 'Efsanevi kahramanların destansı rüyaları',
};
