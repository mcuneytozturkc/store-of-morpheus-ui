import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _theme$ = new BehaviorSubject<'dream' | 'nightmare' | 'memory'>('dream');

  get theme$() {
    return this._theme$.asObservable();
  }

  get theme() {
    return this._theme$.value;
  }

  setTheme(theme: 'dream' | 'nightmare' | 'memory') {
    this._theme$.next(theme);
  }
}
