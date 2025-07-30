import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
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
  get backgroundClass() { return 'app-background-' + this.theme; }

  onThemeChange(newTheme: 'dream' | 'nightmare' | 'memory') {
    this.theme = newTheme;
  }

}
