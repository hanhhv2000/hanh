import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatNhomComponent } from './capnhat-nhom.component';

describe('CapnhatNhomComponent', () => {
  let component: CapnhatNhomComponent;
  let fixture: ComponentFixture<CapnhatNhomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatNhomComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatNhomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
