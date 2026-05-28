import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DreamType } from '../../../model/dream-model/dream-type.enum';
import { NightmareType } from '../../../model/nightmare-model/nightmare-type.enum';
import { TaleType } from '../../../model/tale-model/tale-type.enum';
import { DreamTypeLabels } from '../../../model/dream-model/dream-type-labels.model';
import { NightmareTypeLabels } from '../../../model/nightmare-model/nightmare-type-labels.model';
import { TaleTypeLabels } from '../../../model/tale-model/tale-type-labels.model';
import { SearchParams } from '../../../model/base/search-params.model';

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.css'
})
export class FilterPanelComponent implements OnChanges {
  @Input() libraryType: string | null = null;
  @Output() filterChange = new EventEmitter<SearchParams>();

  typeOptions: string[] = [];
  typeLabels: Record<string, string> = {};
  selectedType: string = '';
  minPrice: number = 0;
  maxPrice: number = 100;
  characterCount: number = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['libraryType'] && this.libraryType) {
      this.setupTypeMeta();
      this.emitFilters();
    }
  }

  setupTypeMeta(): void {
    switch (this.libraryType) {
      case 'dream':
        this.typeOptions = Object.values(DreamType);
        this.typeLabels = DreamTypeLabels;
        break;
      case 'nightmare':
        this.typeOptions = Object.values(NightmareType);
        this.typeLabels = NightmareTypeLabels;
        break;
      case 'tale':
        this.typeOptions = Object.values(TaleType);
        this.typeLabels = TaleTypeLabels;
        break;
      default:
        this.typeOptions = [];
        this.typeLabels = {};
        break;
    }
  }

  onFilterChange(): void {
    this.emitFilters();
  }

  private emitFilters(): void {
    this.filterChange.emit({
      type: this.selectedType || undefined,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      minCharacters: this.characterCount,
      page: 0,
      size: 8
    });
  }
}
