import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditFieldModalComponent } from './edit-field-modal.component';

describe('EditFieldModalComponent', () => {
  let component: EditFieldModalComponent;
  let fixture: ComponentFixture<EditFieldModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditFieldModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditFieldModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
