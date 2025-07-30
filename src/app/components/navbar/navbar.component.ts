import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnChanges {
  @Input() theme: 'dream' | 'nightmare' | 'memory' = 'dream';
  @Output() themeChange = new EventEmitter<'dream' | 'nightmare' | 'memory'>();

  // Temalar ve ikonları
  themes: { value: 'dream' | 'nightmare' | 'memory', label: string, emoji: string }[] = [
    { value: 'dream', label: 'Rüya', emoji: '🌙' },
    { value: 'nightmare', label: 'Kabus', emoji: '👻' },
    { value: 'memory', label: 'Anı', emoji: '📝' }
  ];

  selectedTheme: 'dream' | 'nightmare' | 'memory' = 'dream';
  currentThemeLibrary = 'Library';
  currentLibraryTitle = 'Dreams';
  currentLibraryRoute = 'dreams';

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  constructor(private router: Router) { }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['theme'] && this.theme) {
      this.selectedTheme = this.theme;
      switch (this.theme) {
        case 'dream':
          this.currentThemeLibrary = 'Library';
          this.currentLibraryTitle = 'Dreams';
          this.currentLibraryRoute = 'dreams';
          break;
        case 'nightmare':
          this.currentThemeLibrary = 'Dungeon';
          this.currentLibraryTitle = 'Nightmares';
          this.currentLibraryRoute = 'nightmares';
          break;
        case 'memory':
          this.currentThemeLibrary = 'Alley';
          this.currentLibraryTitle = 'Tales';
          this.currentLibraryRoute = 'tales';
          break;
      }
    }
  }

  selectTheme(theme: 'dream' | 'nightmare' | 'memory') {
    this.selectedTheme = theme;
    this.navigateTo('/home');
    this.themeChange.emit(theme);
  }

  goToLibrary() {
    this.router.navigate(['/library', this.currentLibraryRoute]);
  }

  goToUpload() {
    this.router.navigate(['/upload', this.currentLibraryRoute]);
  }
}
