import { Component, HostListener } from '@angular/core';
import { SocialMediaComponent } from '../../components/social-media/social-media.component';
import { ButtonComponent } from '../../components/button/button.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [SocialMediaComponent, ButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  currentIndex = 0;
  howItWorksButton = 'How it Works??';
  goToLibraryButton = 'Go to the Store';

  constructor(private router: Router) { }

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % 5;
    }, 2000);
  }

  onHow(): void {
    this.router.navigate(['/how']);
  }

  onLibrary(): void {
    this.router.navigate(['/library', "dreams"]);
  }
}
