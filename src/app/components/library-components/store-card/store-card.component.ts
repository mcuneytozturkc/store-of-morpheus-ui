import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '../../button/button.component';
import { RatingSummaryComponent } from '../../rating/rating-summary/rating-summary.component';
import { DreamType } from '../../../model/dream-model/dream-type.enum';
import { DreamTypeLabels } from '../../../model/dream-model/dream-type-labels.model';
import { NightmareType } from '../../../model/nightmare-model/nightmare-type.enum';
import { NightmareTypeLabels } from '../../../model/nightmare-model/nightmare-type-labels.model';
import { TaleType } from '../../../model/tale-model/tale-type.enum';
import { TaleTypeLabels } from '../../../model/tale-model/tale-type-labels.model';
import { FavoritesService } from '../../../services/favorites.service';

@Component({
  selector: 'app-store-card',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, RatingSummaryComponent],
  templateUrl: './store-card.component.html',
  styleUrl: './store-card.component.css'
})
export class StoreCardComponent implements OnChanges {
  hover = false;
  descriptionExpanded = false;

  @Input() data: any;
  @Input() storyType: string = '';
  @Input() buttonLabel: string = 'Sepete Ekle';
  /** Hikayenin yeni sayılması için gün eşiği */
  @Input() newThresholdDays = 7;

  @Output() buttonClick = new EventEmitter<void>();

  imageUrl = '';
  storyName = '';
  storyCategory = '';   // orijinal enum değeri
  categoryLabel = '';   // kullanıcıya gösterilen yaratıcı etiket
  description = '';
  price: number | string = '';
  uuid = '';
  authorUuid = '';
  authorPenName = '';

  isNew = false;

  constructor(private favoritesService: FavoritesService) {}

  ngOnChanges(): void {
    if (!this.data || !this.storyType) return;

    this.uuid          = this.data.uuid || '';
    this.storyName     = this.getStoryName(this.data);
    this.description   = this.data.description || '';
    this.price         = this.data.price ?? '';
    this.authorUuid    = this.data.authorUuid || '';
    this.authorPenName = this.data.authorPenName || '';

    // "Yeni" badge — creationDate varsa son N gün içinde mi?
    if (this.data.creationDate) {
      const created = new Date(this.data.creationDate);
      const diffDays = (Date.now() - created.getTime()) / (1000 * 60 * 60 * 24);
      this.isNew = diffDays <= this.newThresholdDays;
    }

    const typeKey = Object.keys(this.data).find(k => k.toLowerCase().endsWith('type'));
    if (typeKey) {
      const enumValue: string = this.data[typeKey];
      this.storyCategory = enumValue;
      this.categoryLabel = this.resolveCategoryLabel(enumValue);

      const enumsMap: Record<string, any> = {
        dream: DreamType,
        nightmare: NightmareType,
        tale: TaleType,
      };
      const currentEnum = enumsMap[this.storyType];
      const enumKey = this.enumKeyFromValue(currentEnum, enumValue);
      if (enumKey) {
        this.imageUrl = `assets/${this.storyType}/${enumKey}.png`;
      }
    }
  }

  get isFavorite(): boolean {
    return this.uuid ? this.favoritesService.isFavorite(this.uuid) : false;
  }

  toggleFavorite(event: Event): void {
    event.stopPropagation();
    if (this.uuid) this.favoritesService.toggle(this.uuid);
  }

  toggleDescription(): void {
    this.descriptionExpanded = !this.descriptionExpanded;
  }

  onButtonClick(): void {
    this.buttonClick.emit();
  }

  private getStoryName(data: any): string {
    return data.dreamName || data.nightmareName || data.taleName || '';
  }

  private resolveCategoryLabel(enumValue: string): string {
    // Tüm label map'lerini sırayla kontrol et
    const allMaps: Record<string, string>[] = [
      DreamTypeLabels as any,
      NightmareTypeLabels as any,
      TaleTypeLabels as any,
    ];
    for (const map of allMaps) {
      if (map[enumValue]) return map[enumValue];
    }
    return enumValue; // fallback: orijinal enum değeri
  }

  private enumKeyFromValue(enumObj: any, value: string): string | undefined {
    return Object.entries(enumObj).find(
      ([_, val]) =>
        typeof val === 'string' &&
        val.toLowerCase().trim() === value.toLowerCase().trim()
    )?.[0];
  }
}
