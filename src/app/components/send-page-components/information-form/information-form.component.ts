import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '../../button/button.component';

@Component({
  selector: 'app-information-form',
  templateUrl: './information-form.component.html',
  styleUrls: ['./information-form.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent]
})
export class InformationFormComponent {
  @Output() next = new EventEmitter<any>();

  infoForm: FormGroup;
  submitted = false;



  constructor(private fb: FormBuilder) {
    this.infoForm = this.fb.group({
      fullname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      recieverDesc: ['', Validators.required],
      time: ['', Validators.required],
      address: ['', Validators.required],
      placeDesc: ['', Validators.required],
    });
  }

  get f() { return this.infoForm.controls; }

  onContinue() {
    this.submitted = true;
    if (this.infoForm.invalid) return;
    this.next.emit(this.infoForm.value);
  }
}
