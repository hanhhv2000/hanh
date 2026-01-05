import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DieukhoanComponent } from './dieukhoan.component';

describe('DieukhoanComponent', () => {
  let component: DieukhoanComponent;
  let fixture: ComponentFixture<DieukhoanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DieukhoanComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DieukhoanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
