import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ButtonComponent } from '../../components/button/button.component';
import { OrderConfirmationData } from '../../services/order.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  templateUrl: './order-confirmation.component.html',
  styleUrl: './order-confirmation.component.css'
})
export class OrderConfirmationComponent implements OnInit {
  order: OrderConfirmationData | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const state = this.router.getCurrentNavigation()?.extras?.state as { order: OrderConfirmationData } | undefined;
    if (state?.order) {
      this.order = state.order;
    } else {
      const nav = history.state as { order?: OrderConfirmationData };
      this.order = nav?.order ?? null;
    }
  }

  get shortOrderId(): string {
    return this.order?.uuid?.slice(0, 8).toUpperCase() ?? '---';
  }

  get estimatedDelivery(): string {
    if (!this.order?.estimatedDelivery) return '';
    return new Date(this.order.estimatedDelivery).toLocaleString('tr-TR', {
      day: '2-digit', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
