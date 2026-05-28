import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RatingService, RatingSummary } from '../../../services/rating.service';
import { StarRatingComponent } from '../star-rating/star-rating.component';

@Component({
  selector: 'app-rating-summary',
  standalone: true,
  imports: [CommonModule, StarRatingComponent],
  templateUrl: './rating-summary.component.html',
  styleUrl: './rating-summary.component.css'
})
export class RatingSummaryComponent implements OnChanges {
  @Input() storyUuid: string = '';

  summary: RatingSummary | null = null;

  constructor(private ratingService: RatingService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['storyUuid'] && this.storyUuid) {
      this.ratingService.getSummary(this.storyUuid).subscribe({
        next: (res) => { this.summary = res.data; },
        error: () => { this.summary = null; }
      });
    }
  }
}
