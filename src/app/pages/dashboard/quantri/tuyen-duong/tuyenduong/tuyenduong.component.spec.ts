import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TuyenduongComponent } from './tuyenduong.component';

describe('TuyenduongComponent', () => {
  let component: TuyenduongComponent;
  let fixture: ComponentFixture<TuyenduongComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TuyenduongComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TuyenduongComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
