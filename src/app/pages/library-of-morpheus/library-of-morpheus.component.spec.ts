import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LibraryOfMorpheusComponent } from './library-of-morpheus.component';

describe('LibraryOfMorpheusComponent', () => {
  let component: LibraryOfMorpheusComponent;
  let fixture: ComponentFixture<LibraryOfMorpheusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibraryOfMorpheusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LibraryOfMorpheusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
