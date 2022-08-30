import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatDonviComponent } from './capnhat-donvi.component';

describe('CapnhatDonviComponent', () => {
  let component: CapnhatDonviComponent;
  let fixture: ComponentFixture<CapnhatDonviComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatDonviComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatDonviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
