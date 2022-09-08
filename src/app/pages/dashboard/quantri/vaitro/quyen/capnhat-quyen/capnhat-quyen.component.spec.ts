import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatQuyenComponent } from './capnhat-quyen.component';

describe('CapnhatQuyenComponent', () => {
  let component: CapnhatQuyenComponent;
  let fixture: ComponentFixture<CapnhatQuyenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatQuyenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatQuyenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
