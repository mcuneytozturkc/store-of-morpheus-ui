import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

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
  cartCount = 0;
  isMenuOpen = false;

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
    this.isMenuOpen = false;
  }

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartCount = items.length;
    });
  }

  constructor(private router: Router, private cartService: CartService) { }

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

  isThemeDropdownOpen = false;

  get selectedThemeEmoji() {
    return this.themes.find(t => t.value === this.selectedTheme)?.emoji || '🎨';
  }
  get selectedThemeLabel() {
    return this.themes.find(t => t.value === this.selectedTheme)?.label || '';
  }

  goToLibrary() {
    this.router.navigate(['/library', this.currentLibraryRoute]);
    this.isMenuOpen = false;
  }

  goToUpload() {
    this.router.navigate(['/upload', this.currentLibraryRoute]);
    this.isMenuOpen = false;
  }

  closeOffcanvas() {
    const offcanvas = document.getElementById('navbarOffcanvas');
    if (offcanvas) {
      // @ts-ignore
      bootstrap.Offcanvas.getOrCreateInstance(offcanvas).hide();
    }
  }

}
