import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VaitroQuyenComponent } from './vaitro-quyen.component';

describe('VaitroQuyenComponent', () => {
  let component: VaitroQuyenComponent;
  let fixture: ComponentFixture<VaitroQuyenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VaitroQuyenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VaitroQuyenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
