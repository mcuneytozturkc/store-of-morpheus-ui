import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EditFieldModalComponent } from '../edit-field-modal/edit-field-modal.component';

@Component({
  selector: 'app-information-modal',
  standalone: true,
  imports: [EditFieldModalComponent, CommonModule, FormsModule],
  templateUrl: './information-modal.component.html',
  styleUrl: './information-modal.component.css'
})
export class InformationModalComponent {
  @Input() info: any = {};
  editingField: string | null = null;
  modalOpen = false;
  currentField: string = '';
  editValue: string = '';

  editField(field: string) {
    this.editingField = field;
  }

  openEditModal(field: string, event: MouseEvent) {
    event.stopPropagation();
    this.currentField = field;
    this.modalOpen = true;
  }

  onFieldSave(event: { field: string, value: any }) {
    this.info[event.field] = event.value;
    this.modalOpen = false;
    this.editingField = null;
  }

  fields = [
    { key: 'fullname', label: 'Reciever Name:' },
    { key: 'recieverDesc', label: 'Reciever Description:' },
    { key: 'time', label: 'Time of Delivery:' },
    { key: 'address', label: 'Reciever Situation:' },
    { key: 'placeDesc', label: 'Location Description:' }
  ];


  startEdit(key: string) {
    this.editingField = key;
    this.editValue = this.info[key];
  }

  saveEdit(key: string) {
    this.info[key] = this.editValue;
    this.editingField = null;
  }

  cancelEdit() {
    this.editingField = null;
  }


}


