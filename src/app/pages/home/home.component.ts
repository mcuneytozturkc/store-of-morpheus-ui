import { Component, HostListener } from '@angular/core';
import { SocialMediaComponent } from '../../components/social-media/social-media.component';
import { ButtonComponent } from '../../components/button/button.component';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [SocialMediaComponent, ButtonComponent, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
// home.component.ts
export class HomeComponent {
  currentIndex = 0;
  howItWorksButton = 'How it Works??';
  goToLibraryButton = 'Go to the Store';

  homeParts = [
    { text: 'Welcome <br> to', align: '' },
    { text: 'Buy an Experience', align: 'left' },
    { text: 'Share yours', align: 'right' },
    { text: 'Send it to anyone', align: 'left' },
    { text: 'Let them have it!!', align: '' }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.homeParts.length;
    }, 2000);
  }

  onHow(): void {
    this.router.navigate(['/how']);
  }

  onLibrary(): void {
    this.router.navigate(['/library', 'dreams']);
  }
}
