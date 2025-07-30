import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-field-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-field-modal.component.html',
  styleUrl: './edit-field-modal.component.css'
})
export class EditFieldModalComponent {
  @Input() value: any;
  @Input() field?: string;
  @Output() save = new EventEmitter<{ field: string, value: any }>();
  @Output() close = new EventEmitter<void>();

  saveField() {
    this.save.emit({ field: this.field ?? '', value: this.value });
  }

  closeField() {
    this.close.emit();
  }

}
