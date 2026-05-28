import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthorService, AuthorData, AuthorStoriesData } from '../../services/author.service';
import { CartService } from '../../services/cart.service';
import { StoreCardComponent } from '../../components/library-components/store-card/store-card.component';
import { Dream } from '../../model/dream-model/dream.model';
import { Nightmare } from '../../model/nightmare-model/nightmare.model';
import { Tale } from '../../model/tale-model/tale.model';

interface StoryEntry {
  data: Dream | Nightmare | Tale;
  storyType: string;
  name: string;
}

@Component({
  selector: 'app-author-profile',
  standalone: true,
  imports: [CommonModule, RouterModule, StoreCardComponent],
  templateUrl: './author-profile.component.html',
  styleUrl: './author-profile.component.css',
})
export class AuthorProfileComponent implements OnInit {
  uuid = '';
  author: AuthorData | null = null;
  stories: StoryEntry[] = [];
  loading = true;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private authorService: AuthorService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.uuid = params.get('uuid') ?? '';
      this.loading = true;
      this.notFound = false;
      this.author = null;
      this.stories = [];
      this.loadProfile();
    });
  }

  private loadProfile(): void {
    this.authorService.getProfile(this.uuid).subscribe({
      next: res => {
        this.author = res.data;
        this.loadStories();
      },
      error: () => {
        this.notFound = true;
        this.loading = false;
      },
    });
  }

  private loadStories(): void {
    this.authorService.getStories(this.uuid).subscribe({
      next: res => {
        const data: AuthorStoriesData = res.data ?? { dreams: [], nightmares: [], tales: [] };
        const entries: StoryEntry[] = [
          ...(data.dreams ?? []).map(d => ({
            data: d,
            storyType: 'dream',
            name: d.dreamName,
          })),
          ...(data.nightmares ?? []).map(n => ({
            data: n,
            storyType: 'nightmare',
            name: n.nightmareName,
          })),
          ...(data.tales ?? []).map(t => ({
            data: t,
            storyType: 'tale',
            name: t.taleName,
          })),
        ];
        this.stories = entries;
        this.loading = false;
      },
      error: () => { this.loading = false; },
    });
  }

  addToCart(entry: StoryEntry): void {
    this.cartService.addToCart({
      id: (entry.data as any).id,
      uuid: entry.data.uuid,
      name: entry.name,
      price: entry.data.price,
    });
  }

  get totalStoryCount(): number {
    return this.stories.length;
  }
}
