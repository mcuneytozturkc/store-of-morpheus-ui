import { CommonModule } from '@angular/common';
import { Component, ContentChild, ContentChildren, ElementRef, EventEmitter, Input, Output, QueryList } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() text: string = 'Tıkla';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled: boolean = false;
  @Input() className: string = 'btn btn-primary'; // varsayılan Bootstrap sınıfı
  @Output() clicked = new EventEmitter<Event>();

  hasProjectedContent = false;

  @ContentChild('projectedContent', { read: ElementRef }) projectedContent?: ElementRef;

  get finalClassName(): string {
    // Bootstrap buton sınıflarına zaten sahipse doğrudan kullan, yoksa btn ekle
    return this.className.includes('btn') ? this.className : `btn ${this.className}`;
  }

  handleClick(event: Event): void {
    if (!this.disabled) {
      this.clicked.emit(event);
    }
  }

  ngAfterContentInit(): void {
    this.hasProjectedContent = !!this.projectedContent;
  }
}
