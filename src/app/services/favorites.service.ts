import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private readonly storageKey = 'morpheus_favorites';
  private favoritesSubject = new BehaviorSubject<string[]>(this.loadFromStorage());
  favorites$ = this.favoritesSubject.asObservable();

  private loadFromStorage(): string[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private save(ids: string[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(ids));
  }

  isFavorite(uuid: string): boolean {
    return this.favoritesSubject.value.includes(uuid);
  }

  toggle(uuid: string): void {
    const current = this.favoritesSubject.value;
    const updated = current.includes(uuid)
      ? current.filter(id => id !== uuid)
      : [...current, uuid];
    this.favoritesSubject.next(updated);
    this.save(updated);
  }

  getFavorites(): string[] {
    return this.favoritesSubject.value;
  }

  count(): number {
    return this.favoritesSubject.value.length;
  }
}
