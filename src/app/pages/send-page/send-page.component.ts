import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../components/button/button.component';
import { InformationFormComponent } from '../../components/send-page-components/information-form/information-form.component';
import { InformationModalComponent } from '../../components/send-page-components/information-modal/information-modal.component';
import { PaymentFormComponent } from '../../components/send-page-components/payment-form/payment-form.component';
import { ConfirmationModalComponent } from '../../components/confirmation-modal/confirmation-modal.component';

@Component({
  selector: 'app-send-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, InformationFormComponent, InformationModalComponent, PaymentFormComponent, ConfirmationModalComponent],
  templateUrl: './send-page.component.html',
  styleUrl: './send-page.component.css'
})
export class SendPageComponent {
  step: 1 | 2 = 1;
  information: any = null;

  modalActive = false;
  modalText = '';
  modalTarget: 'kvkk' | 'effect' | null = null;

  kvkkText = "`KVKK onayı örnek metni...`";
  effectText = `Etkisiz kalabilir onayı örnek metni...`;
  kvkkChecked = false;
  effectChecked = false;

  onCheckboxChange(evt: { type: 'kvkk' | 'effect', value: boolean }) {
    if (evt.type === 'kvkk') this.kvkkChecked = evt.value;
    if (evt.type === 'effect') this.effectChecked = evt.value;
  }

  openModalHandler(event: { type: 'kvkk' | 'effect' }) {
    this.modalTarget = event.type;
    this.modalText = event.type === 'kvkk'
      ? this.kvkkText
      : this.effectText;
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


  onInformationNext(info: any) {
    this.information = info;
    this.step = 2;
  }

  onConfirm() {


  }
}
