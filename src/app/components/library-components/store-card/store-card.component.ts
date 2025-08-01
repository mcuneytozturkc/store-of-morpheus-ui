import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { ButtonComponent } from '../../button/button.component';
import { DreamType } from '../../../model/dream-model/dream-type.enum';
import { NightmareType } from '../../../model/nightmare-model/nightmare-type.enum';
import { TaleType } from '../../../model/tale-model/tale-type.enum';

@Component({
  selector: 'app-store-card',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './store-card.component.html',
  styleUrl: './store-card.component.css'
})
export class StoreCardComponent {
  hover: boolean = false;
  descriptionExpanded: boolean = false;

  toggleDescription(): void {
    this.descriptionExpanded = !this.descriptionExpanded;
  }

  @Input() data: any;
  @Input() storyType: string = '';
  @Input() buttonLabel: string = 'Satın al';

  @Output() buttonClick = new EventEmitter<void>();

  imageUrl: string = '';
  storyName: string = '';
  storyCategory: string = '';
  description: string = '';
  price: string = '';

  ngOnChanges(): void {
    if (!this.data || !this.storyType) return;

    this.storyName = this.getStoryName(this.data);
    this.description = this.data.description || '';
    this.price = this.data.price || '';

    const typeKey = Object.keys(this.data).find(key => key.toLowerCase().endsWith('type'));

    if (typeKey) {
      const enumValue = this.data[typeKey];
      this.storyCategory = enumValue;

      const enumsMap: Record<string, any> = {
        dream: DreamType,
        nightmare: NightmareType,
        tale: TaleType,
      };

      const currentEnum = enumsMap[this.storyType];
      const enumKey = this.enumKeyFromValue(currentEnum, enumValue.toLowerCase());

      if (enumKey) {
        this.imageUrl = `assets/${this.storyType}/${enumKey}.png`;
      }
    }
  }


  onButtonClick() {
    this.buttonClick.emit();
  }

  getStoryName(data: any): string {
    return data.dreamName || data.nightmareName || data.taleName || '';
  }

  enumKeyFromValue(enumObj: any, value: string): string | undefined {
    return Object.entries(enumObj).find(([_, val]) =>
      typeof val === 'string' &&
      val.toLowerCase().trim() === value.toLowerCase().trim()
    )?.[0];
  }



}
