import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './star-rating.component.html',
  styleUrl: './star-rating.component.css'
})
export class StarRatingComponent {
  @Input() rating: number = 0;
  @Input() readonly: boolean = true;
  @Output() ratingChange = new EventEmitter<number>();

  stars = [1, 2, 3, 4, 5];
  hoverRating = 0;

  getStarClass(star: number): string {
    const effective = (!this.readonly && this.hoverRating > 0) ? this.hoverRating : this.rating;
    if (effective >= star) return 'star full';
    if (effective >= star - 0.5) return 'star half';
    return 'star empty';
  }

  onHover(star: number): void {
    if (!this.readonly) this.hoverRating = star;
  }

  onLeave(): void {
    this.hoverRating = 0;
  }

  onClick(star: number): void {
    if (!this.readonly) {
      this.rating = star;
      this.ratingChange.emit(star);
    }
  }
}
