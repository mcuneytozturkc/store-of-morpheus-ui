import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { StoreCardComponent } from '../../components/library-components/store-card/store-card.component';
import { FilterPanelComponent } from '../../components/library-components/filter-panel/filter-panel.component';
import { DreamService } from '../../services/dream.service';
import { NightmareService } from '../../services/nightmare.service';
import { TaleService } from '../../services/tale.service';
import { StoryType } from '../../model/base/story-type.model';
import { Dream } from '../../model/dream-model/dream.model';

@Component({
  standalone: true,
  selector: 'app-library-of-morpheus',
  templateUrl: './library-of-morpheus.component.html',
  styleUrls: ['./library-of-morpheus.component.css'],
  imports: [CommonModule, StoreCardComponent, FilterPanelComponent],
})
export class LibraryOfMorpheusComponent implements OnInit, OnDestroy {
  storyTypeOptions = ['dreams', 'nightmares', 'tales'];
  storyType: string = '';
  dataList: any[] = [];
  filteredList: any[] = [];

  currentPage = 1;
  columns = 4;
  rows = 2;
  itemsPerPage = this.columns * this.rows;

  constructor(
    private route: ActivatedRoute,
    private dreamService: DreamService,
    private nightmareService: NightmareService,
    private taleService: TaleService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const rawType = params.get('type')?.toLowerCase() || '';

      if (this.storyTypeOptions.includes(rawType)) {
        const cleanedType = rawType.endsWith('s') ? rawType.slice(0, -1) : rawType;
        this.storyType = cleanedType.toLowerCase();
        switch (this.storyType) {
          case StoryType.DREAM.toLowerCase():
            this.dreamService.getAll().subscribe((data) => {
              this.dataList = data.data;
              this.updatePageSize(); // önemli
            });
            break;
          case StoryType.NIGHTMARE.toLowerCase():
            this.nightmareService.getAll().subscribe((data) => {
              this.dataList = data.data;
              this.updatePageSize();
            });
            break;
          case StoryType.TALE.toLowerCase():
            this.taleService.getAll().subscribe((data) => {
              this.dataList = data.data;
              this.updatePageSize();
            });
            break;
          default:
            console.error('Bilinmeyen hikaye türü');
        }
      } else {
        this.dataList = [];
      }
    });

    this.updatePageSize(); // İlk yüklenmede
    window.addEventListener('resize', this.updatePageSizeBound);
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.updatePageSizeBound);
  }

  onAddToCart(item: Dream): void {
    // TODO
  }

  onFiltered(filtered: any[]): void {
    this.filteredList = filtered;
    this.currentPage = 1;
  }

  get paginatedData() {
    const source = this.filteredList.length > 0 ? this.filteredList : this.dataList;
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return source.slice(start, start + this.itemsPerPage);
  }

  get totalPages() {
    const source = this.filteredList.length > 0 ? this.filteredList : this.dataList;
    return Math.ceil(source.length / this.itemsPerPage);
  }

  /** ✅ Responsive hesaplama */
  updatePageSize = () => {
    const cardWidth = 280;  // margin dahil tahmini
    const cardHeight = 370; // margin dahil tahmini
    const horizontalSpace = window.innerWidth - 280; // sidebar'ı düş
    const verticalSpace = window.innerHeight - 320;  // navbar ve footer'ı düş

    this.columns = Math.max(1, Math.floor(horizontalSpace / cardWidth));
    this.rows = Math.max(1, Math.floor(verticalSpace / cardHeight));
    this.itemsPerPage = this.columns * this.rows;

    if (this.currentPage > this.totalPages) {
      this.currentPage = 1;
    }
  };

  // Referans korumak için bound method
  private updatePageSizeBound = this.updatePageSize.bind(this);

  setPage(page: number) {
    this.currentPage = page;
  }

  getEmptySlots() {
    const items = this.paginatedData.length;
    return Array(this.itemsPerPage - items);
  }
}
