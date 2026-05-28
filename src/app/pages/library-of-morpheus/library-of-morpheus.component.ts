import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { StoreCardComponent } from '../../components/library-components/store-card/store-card.component';
import { FilterPanelComponent } from '../../components/library-components/filter-panel/filter-panel.component';
import { DreamService } from '../../services/dream.service';
import { NightmareService } from '../../services/nightmare.service';
import { TaleService } from '../../services/tale.service';
import { CartService } from '../../services/cart.service';
import { StoryType } from '../../model/base/story-type.model';
import { Observable } from 'rxjs';
import { BaseResponse } from '../../model/base/base-response.model';
import { PageResponse } from '../../model/base/page-response.model';
import { SearchParams } from '../../model/base/search-params.model';
import { Dream } from '../../model/dream-model/dream.model';
import { Nightmare } from '../../model/nightmare-model/nightmare.model';
import { Tale } from '../../model/tale-model/tale.model';

type StoryItem = Dream | Nightmare | Tale;

export type SortOption = 'newest' | 'price_asc' | 'price_desc';

const SORT_MAP: Record<SortOption, string> = {
  newest:     'creationDate,desc',
  price_asc:  'price,asc',
  price_desc: 'price,desc',
};

@Component({
  standalone: true,
  selector: 'app-library-of-morpheus',
  templateUrl: './library-of-morpheus.component.html',
  styleUrls: ['./library-of-morpheus.component.css'],
  imports: [CommonModule, StoreCardComponent, FilterPanelComponent],
})
export class LibraryOfMorpheusComponent implements OnInit {
  storyType: string = '';
  dataList: StoryItem[] = [];
  loading = false;
  endOfPageMessage = '';

  // Sayfalama durumu
  totalElements = 0;
  totalPages = 0;
  currentPage = 0;
  pageSize = 8;

  sortOption: SortOption = 'newest';
  sortOptions: { value: SortOption; label: string }[] = [
    { value: 'newest',     label: '🆕 En Yeni' },
    { value: 'price_asc',  label: '💰 Fiyat ↑' },
    { value: 'price_desc', label: '💎 Fiyat ↓' },
  ];

  private activeFilters: SearchParams = {
    minPrice: 0,
    maxPrice: 100,
    minCharacters: 0,
    page: 0,
    size: this.pageSize,
    sort: SORT_MAP['newest'],
  };

  constructor(
    private route: ActivatedRoute,
    private dreamService: DreamService,
    private nightmareService: NightmareService,
    private taleService: TaleService,
    private cartService: CartService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const rawType = params.get('type')?.toLowerCase() ?? '';
      const cleanedType = rawType.endsWith('s') ? rawType.slice(0, -1) : rawType;
      this.storyType = cleanedType;
      this.currentPage = 0;
      this.activeFilters = { ...this.activeFilters, page: 0 };
      this.setEndMessage();
      this.fetchData(this.activeFilters);
    });
  }

  onFilterChange(params: SearchParams): void {
    // Filtre değişince sayfa sıfırlanır
    this.currentPage = 0;
    this.activeFilters = { ...params, page: 0, size: this.pageSize, sort: SORT_MAP[this.sortOption] };
    this.fetchData(this.activeFilters);
  }

  onSortChange(value: SortOption): void {
    this.sortOption = value;
    this.currentPage = 0;
    this.activeFilters = { ...this.activeFilters, page: 0, sort: SORT_MAP[value] };
    this.fetchData(this.activeFilters);
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages) return;
    this.currentPage = page;
    this.activeFilters = { ...this.activeFilters, page };
    this.fetchData(this.activeFilters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  // Çok sayfa varsa etrafındaki 5 sayfayı göster
  get visiblePages(): number[] {
    const delta = 2;
    const start = Math.max(0, this.currentPage - delta);
    const end   = Math.min(this.totalPages - 1, this.currentPage + delta);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  private fetchData(params: SearchParams): void {
    this.loading = true;

    const service$ = this.getServiceCall(params);
    if (!service$) {
      this.loading = false;
      return;
    }

    service$.subscribe({
      next: (response: BaseResponse<PageResponse<StoryItem>>) => {
        const page = response.data;
        this.dataList      = page?.content        ?? [];
        this.totalElements = page?.totalElements  ?? 0;
        this.totalPages    = page?.totalPages      ?? 0;
        this.currentPage   = page?.currentPage     ?? 0;
        this.loading = false;
      },
      error: () => {
        this.dataList = [];
        this.totalElements = 0;
        this.totalPages = 0;
        this.loading = false;
      }
    });
  }

  private getServiceCall(params: SearchParams): Observable<BaseResponse<PageResponse<StoryItem>>> | null {
    switch (this.storyType) {
      case StoryType.DREAM.toLowerCase():
        return this.dreamService.search(params) as Observable<BaseResponse<PageResponse<StoryItem>>>;
      case StoryType.NIGHTMARE.toLowerCase():
        return this.nightmareService.search(params) as Observable<BaseResponse<PageResponse<StoryItem>>>;
      case StoryType.TALE.toLowerCase():
        return this.taleService.search(params) as Observable<BaseResponse<PageResponse<StoryItem>>>;
      default:
        return null;
    }
  }

  private setEndMessage(): void {
    switch (this.storyType) {
      case StoryType.DREAM.toLowerCase():
        this.endOfPageMessage = 'End of Library! Wake Up!!';
        break;
      case StoryType.NIGHTMARE.toLowerCase():
        this.endOfPageMessage = 'You have escaped! Now run!!';
        break;
      case StoryType.TALE.toLowerCase():
        this.endOfPageMessage = 'End of Alley! Go Back!!';
        break;
    }
  }

  onAddToCart(item: StoryItem): void {
    const name = (item as Dream).dreamName
      ?? (item as Nightmare).nightmareName
      ?? (item as Tale).taleName
      ?? '';

    this.cartService.addToCart({
      id: item.id,
      uuid: item.uuid,
      name,
      price: item.price,
    });
  }
}
