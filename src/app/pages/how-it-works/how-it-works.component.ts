import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/base/theme.service';

interface HowItWorksStep {
  icon: string;
  title: string;
  description: string;
  navigate: string;
}

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.css'
})
export class HowItWorksComponent {
  @Input() theme: 'dream' | 'nightmare' | 'memory' = 'dream'; // Parent'tan tema alınacak!

  steps: HowItWorksStep[] = [
    {
      icon: 'bi-bag-check',
      title: '1. Choose Your Story',
      description: 'Go to the deep of the store, choose your experience',
      navigate: '/library'
    }, {
      icon: 'bi-send',
      title: '2. Share and Sell',
      description: 'Share your wished experience for your dreams and tales or make it somebodies nightmare.',
      navigate: '/upload'
    },
    {
      icon: 'bi-credit-card',
      title: '3. Send',
      description: 'Our quantum masters will energize your wish, after the small fee',
      navigate: '/send'
    },
    {
      icon: 'bi-emoji-heart-eyes',
      title: '4. Go to the entry',
      description: 'Explore the site',
      navigate: '/home'
    }
  ];

  constructor(private router: Router, private themeService: ThemeService) { }

  onStepClick(step: HowItWorksStep) {
    let currentTheme = this.themeService.theme; // Güncel temayı servisten al
    let target = step.navigate;

    if (step.navigate === '/library' || step.navigate === '/upload') {
      let themeSegment = this.getThemeSegment(currentTheme);
      target = `${step.navigate}/${themeSegment}`;
    }

    this.router.navigate([target]);
  }

  getThemeSegment(theme: 'dream' | 'nightmare' | 'memory') {
    switch (theme) {
      case 'dream': return 'dreams';
      case 'nightmare': return 'nightmares';
      case 'memory': return 'tales';
      default: return 'dreams';
    }
  }
}
