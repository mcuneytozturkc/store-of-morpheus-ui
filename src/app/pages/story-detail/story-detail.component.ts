import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BaseRestService } from '../../services/base/base-rest.service';
import { DreamService } from '../../services/dream.service';
import { NightmareService } from '../../services/nightmare.service';
import { TaleService } from '../../services/tale.service';
import { CartService } from '../../services/cart.service';
import { RatingService, RatingData } from '../../services/rating.service';
import { StoreCardComponent } from '../../components/library-components/store-card/store-card.component';
import { ButtonComponent } from '../../components/button/button.component';
import { RatingSummaryComponent } from '../../components/rating/rating-summary/rating-summary.component';
import { StarRatingComponent } from '../../components/rating/star-rating/star-rating.component';
import { DreamType } from '../../model/dream-model/dream-type.enum';
import { DreamTypeLabels } from '../../model/dream-model/dream-type-labels.model';
import { NightmareType } from '../../model/nightmare-model/nightmare-type.enum';
import { NightmareTypeLabels } from '../../model/nightmare-model/nightmare-type-labels.model';
import { TaleType } from '../../model/tale-model/tale-type.enum';
import { TaleTypeLabels } from '../../model/tale-model/tale-type-labels.model';
import { Dream } from '../../model/dream-model/dream.model';
import { Nightmare } from '../../model/nightmare-model/nightmare.model';
import { Tale } from '../../model/tale-model/tale.model';

type StoryItem = Dream | Nightmare | Tale;

@Component({
  selector: 'app-story-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    StoreCardComponent,
    ButtonComponent,
    RatingSummaryComponent,
    StarRatingComponent,
  ],
  templateUrl: './story-detail.component.html',
  styleUrl: './story-detail.component.css',
})
export class StoryDetailComponent implements OnInit {
  storyType = '';
  uuid = '';
  story: any = null;
  loading = true;
  notFound = false;

  imageUrl = '';
  storyName = '';
  categoryLabel = '';
  storySubtype = '';

  ratings: RatingData[] = [];
  ratingsLoading = false;

  similarStories: StoryItem[] = [];

  constructor(
    private route: ActivatedRoute,
    private dreamService: DreamService,
    private nightmareService: NightmareService,
    private taleService: TaleService,
    private cartService: CartService,
    private ratingService: RatingService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const rawType = params.get('type')?.toLowerCase() ?? '';
      this.storyType = rawType.endsWith('s') ? rawType.slice(0, -1) : rawType;
      this.uuid = params.get('uuid') ?? '';
      this.resetState();
      this.loadStory();
    });
  }

  private resetState(): void {
    this.story = null;
    this.loading = true;
    this.notFound = false;
    this.imageUrl = '';
    this.storyName = '';
    this.categoryLabel = '';
    this.storySubtype = '';
    this.ratings = [];
    this.similarStories = [];
  }

  private loadStory(): void {
    const svc = this.getService();
    if (!svc) { this.loading = false; return; }

    svc.getByUuidRest(this.uuid).subscribe({
      next: res => {
        this.story = res.data;
        this.resolveStoryMeta();
        this.loadRatings();
        this.loadSimilarStories();
        this.loading = false;
      },
      error: () => {
        this.notFound = true;
        this.loading = false;
      },
    });
  }

  private resolveStoryMeta(): void {
    if (!this.story) return;
    this.storyName = this.story.dreamName ?? this.story.nightmareName ?? this.story.taleName ?? '';

    const typeKey = Object.keys(this.story).find(k => k.toLowerCase().endsWith('type'));
    if (typeKey) {
      const enumValue: string = this.story[typeKey];
      this.storySubtype = enumValue;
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

  private loadRatings(): void {
    this.ratingsLoading = true;
    this.ratingService.getByStory(this.uuid).subscribe({
      next: res => {
        this.ratings = res.data ?? [];
        this.ratingsLoading = false;
      },
      error: () => { this.ratingsLoading = false; },
    });
  }

  private loadSimilarStories(): void {
    if (!this.storySubtype) return;
    const svc = this.getService();
    if (!svc) return;

    svc.search({
      type: this.storySubtype,
      minPrice: 0,
      maxPrice: 9999,
      minCharacters: 0,
      page: 0,
      size: 4,
    }).subscribe({
      next: res => {
        this.similarStories = (res.data?.content ?? [])
          .filter((s: any) => s.uuid !== this.uuid)
          .slice(0, 3) as StoryItem[];
      },
      error: () => {},
    });
  }

  addToCart(): void {
    if (!this.story) return;
    this.cartService.addToCart({
      id: this.story.id,
      uuid: this.story.uuid,
      name: this.storyName,
      price: this.story.price,
    });
  }

  addToCartItem(item: StoryItem): void {
    const name = (item as Dream).dreamName
      ?? (item as Nightmare).nightmareName
      ?? (item as Tale).taleName
      ?? '';
    this.cartService.addToCart({
      id: (item as any).id,
      uuid: item.uuid,
      name,
      price: item.price,
    });
  }

  private getService(): BaseRestService<any> | null {
    switch (this.storyType) {
      case 'dream':     return this.dreamService;
      case 'nightmare': return this.nightmareService;
      case 'tale':      return this.taleService;
      default:          return null;
    }
  }

  private resolveCategoryLabel(enumValue: string): string {
    const allMaps: Record<string, string>[] = [
      DreamTypeLabels as any,
      NightmareTypeLabels as any,
      TaleTypeLabels as any,
    ];
    for (const map of allMaps) {
      if (map[enumValue]) return map[enumValue];
    }
    return enumValue;
  }

  private enumKeyFromValue(enumObj: any, value: string): string | undefined {
    return Object.entries(enumObj).find(
      ([_, val]) =>
        typeof val === 'string' &&
        val.toLowerCase().trim() === value.toLowerCase().trim()
    )?.[0];
  }
}
