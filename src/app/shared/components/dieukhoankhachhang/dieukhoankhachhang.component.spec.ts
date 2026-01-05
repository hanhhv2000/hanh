import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DieukhoankhachhangComponent } from './dieukhoankhachhang.component';

describe('DieukhoankhachhangComponent', () => {
  let component: DieukhoankhachhangComponent;
  let fixture: ComponentFixture<DieukhoankhachhangComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DieukhoankhachhangComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DieukhoankhachhangComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
