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
export class LibraryOfMorpheusComponent implements OnInit {
  storyTypeOptions = ['dreams', 'nightmares', 'tales'];
  storyType: string = '';
  dataList: any[] = [];
  filteredList: any[] = [];

  currentPage = 1;
  columns = 4;
  rows = 2;
  itemsPerPage = this.columns * this.rows;
  loading: boolean = false;

  endOfPageMessage: string = "";

  constructor(
    private route: ActivatedRoute,
    private dreamService: DreamService,
    private nightmareService: NightmareService,
    private taleService: TaleService
  ) { }

  ngOnInit(): void {
    try {

      this.route.paramMap.subscribe((params: ParamMap) => {
        this.loading = true;
        const rawType = params.get('type')?.toLowerCase() || '';

        if (this.storyTypeOptions.includes(rawType)) {
          const cleanedType = rawType.endsWith('s') ? rawType.slice(0, -1) : rawType;
          this.storyType = cleanedType.toLowerCase();
          switch (this.storyType) {
            case StoryType.DREAM.toLowerCase():
              this.dreamService.getAll().subscribe((data) => {
                this.dataList = data.data;
              });
              this.endOfPageMessage = "End of Library! Wake Up!!";
              break;
            case StoryType.NIGHTMARE.toLowerCase():
              this.nightmareService.getAll().subscribe((data) => {
                this.dataList = data.data;
              });
              this.endOfPageMessage = "You have escaped! Now run!!";

              break;
            case StoryType.TALE.toLowerCase():
              this.taleService.getAll().subscribe((data) => {
                this.dataList = data.data;
              });
              this.endOfPageMessage = "End of Alley! Go Back!!";
              break;
            default:
              console.error('Bilinmeyen hikaye türü');
          }
        } else {
          this.dataList = [];
          this.loading = false;
        }
      });
    } finally {
      this.loading = false;
    }
  }

  onAddToCart(item: Dream): void {
    // TODO
  }

  onFiltered(filtered: any[]): void {
    this.filteredList = filtered;
    this.currentPage = 1;
  }
}
