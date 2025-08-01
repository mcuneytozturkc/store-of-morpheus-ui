import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ThemeService } from './services/base/theme.service';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, CommonModule, HttpClientModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'store-of-morpheus-ui';
  theme: 'dream' | 'nightmare' | 'memory' = 'dream';
  backgroundClass = 'app-background';

  constructor(private themeService: ThemeService) { }

  ngOnInit() {
    this.onThemeChange('dream');
  }

  readonly classMap: { [key: string]: string } = {
    dream: 'app-background',
    nightmare: 'app-background-nightmare',
    memory: 'app-background-memory'
  };

  onThemeChange(newTheme: string) {
    this.theme = newTheme as any;
    document.body.className = this.classMap[newTheme] || 'app-background';
    this.themeService.setTheme(newTheme as any);
  }

}
