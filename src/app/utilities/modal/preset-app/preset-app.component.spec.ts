import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PresetAppComponent } from './preset-app.component';

describe('PresetAppComponent', () => {
  let component: PresetAppComponent;
  let fixture: ComponentFixture<PresetAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PresetAppComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PresetAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
