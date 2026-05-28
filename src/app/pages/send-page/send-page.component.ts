import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../components/button/button.component';
import { InformationFormComponent } from '../../components/send-page-components/information-form/information-form.component';
import { InformationModalComponent } from '../../components/send-page-components/information-modal/information-modal.component';
import { PaymentFormComponent } from '../../components/send-page-components/payment-form/payment-form.component';
import { ConfirmationModalComponent } from '../../components/confirmation-modal/confirmation-modal.component';
import { LEGAL_TEXTS } from '../../model/base/legal-texts.constants';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

export interface RecipientInfo {
  fullname: string;
  email: string;
  recieverDesc: string;
  time: string;
  address: string;
  placeDesc: string;
}

@Component({
  selector: 'app-send-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, InformationFormComponent, InformationModalComponent, PaymentFormComponent, ConfirmationModalComponent],
  templateUrl: './send-page.component.html',
  styleUrl: './send-page.component.css'
})
export class SendPageComponent {
  @ViewChild(PaymentFormComponent) paymentForm!: PaymentFormComponent;

  step: 1 | 2 = 1;
  information: RecipientInfo | null = null;

  modalActive = false;
  modalText = '';
  modalTarget: 'kvkk' | 'effect' | null = null;

  kvkkChecked = false;
  effectChecked = false;
  checkoutError: string | null = null;
  isSubmitting = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  onCheckboxChange(evt: { type: 'kvkk' | 'effect', value: boolean }) {
    if (evt.type === 'kvkk') this.kvkkChecked = evt.value;
    if (evt.type === 'effect') this.effectChecked = evt.value;
  }

  openModalHandler(event: { type: 'kvkk' | 'effect' }) {
    this.modalTarget = event.type;
    this.modalText = LEGAL_TEXTS[event.type];
    this.modalActive = true;
  }

  closeModal() {
    this.modalActive = false;
    this.modalTarget = null;
  }

  onModalConfirm() {
    if (this.modalTarget === 'kvkk') this.kvkkChecked = true;
    else if (this.modalTarget === 'effect') this.effectChecked = true;
    this.closeModal();
  }

  onInformationNext(info: RecipientInfo) {
    this.information = info;
    this.step = 2;
  }

  onConfirm() {
    if (!this.information || this.isSubmitting) return;

    const cartItems = this.cartService.getCartItems();
    const storyUuids = cartItems.map(item => item.uuid).filter(uuid => !!uuid);

    if (storyUuids.length === 0) {
      this.checkoutError = 'Sepetinizde ürün bulunmuyor.';
      return;
    }

    const paymentMethod = this.paymentForm?.getPaymentMethod() ?? 'CREDIT_CARD';

    this.isSubmitting = true;
    this.checkoutError = null;

    this.orderService.checkout({
      storyUuids,
      recipientName: this.information.fullname,
      recipientEmail: this.information.email,
      paymentMethod,
    }).subscribe({
      next: (response) => {
        this.cartService.clearCart();
        this.router.navigate(['/order-confirmation'], {
          state: { order: response.data }
        });
      },
      error: () => {
        this.checkoutError = 'Sipariş oluşturulamadı. Lütfen tekrar deneyin.';
        this.isSubmitting = false;
      }
    });
  }
}
