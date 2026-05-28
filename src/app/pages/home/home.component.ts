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

  howItWorksButton = 'Nasıl Çalışır?';
  goToLibraryButton = 'Hikayeleri Keşfet';
  uploadButton = '+ Hikaye Yükle';

  homeParts = [
    { text: 'Morpheus\'un<br>Dükkânı', align: '' },
    { text: 'Bir Deneyim Satın Al', align: 'left' },
    { text: 'Kendininkini Paylaş', align: 'right' },
    { text: 'Herkese Gönder', align: 'left' },
    { text: 'Hayallerini Yaşat!', align: '' }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.homeParts.length;
    }, 2500);
  }

  onHow(): void {
    this.router.navigate(['/how']);
  }

  onLibrary(): void {
    this.router.navigate(['/library', 'dreams']);
  }

  onUpload(): void {
    this.router.navigate(['/upload', 'dream']);
  }

  onDream(): void {
    this.router.navigate(['/library', 'dreams']);
  }

  onNightmare(): void {
    this.router.navigate(['/library', 'nightmares']);
  }

  onTale(): void {
    this.router.navigate(['/library', 'tales']);
  }

  goTo(index: number): void {
    this.currentIndex = index;
  }
}
