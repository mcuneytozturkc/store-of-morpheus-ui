import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../../button/button.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-form.component.html',
  styleUrl: './payment-form.component.css'
})
export class PaymentFormComponent {

  accountName = 'Muhsin Cüneyt Öztürk';
  iban = 'TR12 3456 7890 1234 5678 9101 12';
  qrCodeUrl = 'assets/qr-code-url.png';
  copied = false;
  ccno = '';
  exp = '';
  cvc = '';
  name = '';

  activeTab: 'credit' | 'iban' = 'credit';

  @Output() confirm = new EventEmitter<string>();

  setTab(tab: 'credit' | 'iban') {
    this.activeTab = tab;
  }

  getPaymentMethod(): string {
    return this.activeTab === 'credit' ? 'CREDIT_CARD' : 'IBAN';
  }

  @Output() openModal = new EventEmitter<{ type: 'kvkk' | 'effect' }>();
  @Input() kvkkChecked = false;
  @Input() effectChecked = false;
  @Output() checkedChange = new EventEmitter<{ type: 'kvkk' | 'effect', value: boolean }>();

  openModalClick(type: 'kvkk' | 'effect', event: Event) {
    event.preventDefault();
    this.openModal.emit({ type });
  }

  copyIban() {
    navigator.clipboard.writeText(this.iban.replace(/\s/g, '')).then(() => {
      this.copied = true;
      setTimeout(() => {
        this.copied = false;
      }, 1200);
    });
  }

  getChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }
}
