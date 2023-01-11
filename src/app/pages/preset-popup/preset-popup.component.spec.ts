import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PresetPopupComponent } from './preset-popup.component';

describe('PresetPopupComponent', () => {
  let component: PresetPopupComponent;
  let fixture: ComponentFixture<PresetPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PresetPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PresetPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
