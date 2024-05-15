import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogXoaTuyenduongComponent } from './dialog-xoa-tuyenduong.component';

describe('DialogXoaTuyenduongComponent', () => {
  let component: DialogXoaTuyenduongComponent;
  let fixture: ComponentFixture<DialogXoaTuyenduongComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DialogXoaTuyenduongComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DialogXoaTuyenduongComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
