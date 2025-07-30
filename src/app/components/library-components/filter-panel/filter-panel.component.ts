import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DreamType } from '../../../model/dream-model/dream-type.enum';
import { NightmareType } from '../../../model/nightmare-model/nightmare-type.enum';
import { TaleType } from '../../../model/tale-model/tale-type.enum';
import { DreamTypeLabels } from '../../../model/dream-model/dream-type-labels.model';
import { NightmareTypeLabels } from '../../../model/nightmare-model/nightmare-type-labels.model';
import { TaleTypeLabels } from '../../../model/tale-model/tale-type-labels.model';

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-panel.component.html',
  styleUrl: './filter-panel.component.css'
})
export class FilterPanelComponent implements OnChanges {
  @Input() dataList: any[] = [];
  @Input() libraryType: string | null = null;
  @Output() filtered = new EventEmitter<any[]>();

  typeOptions: string[] = [];
  typeLabels: any;
  selectedType: string = '';
  minPrice: number = 0;
  maxPrice: number = 100;
  characterCount: number = 0;
  typeKey: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['libraryType'] && this.libraryType) {
      this.setupTypeMeta();
    }

    // İstersen data geldikçe filtreyi tetikle
    if (changes['dataList'] && this.dataList?.length) {
      this.onFilterChange();
    }
  }

  setupTypeMeta(): void {
    switch (this.libraryType) {
      case 'dream':
        this.typeKey = 'dreamType';
        this.typeOptions = Object.values(DreamType);
        this.typeLabels = DreamTypeLabels;
        break;
      case 'nightmare':
        this.typeKey = 'nightmareType';
        this.typeOptions = Object.values(NightmareType);
        this.typeLabels = NightmareTypeLabels;
        break;
      case 'tale':
        this.typeKey = 'taleType';
        this.typeOptions = Object.values(TaleType);
        this.typeLabels = TaleTypeLabels;
        break;
      default:
        this.typeKey = '';
        this.typeOptions = [];
        this.typeLabels = {};
        break;
    }
  }

  onFilterChange(): void {
    const filtered = this.dataList.filter(item => {
      const price = typeof item.price === 'number' ? item.price : parseFloat(item.price?.replace('$', '') || '0');
      const characterLen = item.characters?.length ?? 0;
      console.log(characterLen);
      const typeMatch = this.selectedType ? item[this.typeKey] === this.selectedType : true;
      const priceMatch = price >= this.minPrice && price <= this.maxPrice;
      const characterMatch = characterLen >= this.characterCount;

      return typeMatch && priceMatch && characterMatch;
    });

    this.filtered.emit(filtered);
  }
}
