import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CameraActiveComponent } from './camera-active.component';

describe('CameraActiveComponent', () => {
  let component: CameraActiveComponent;
  let fixture: ComponentFixture<CameraActiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CameraActiveComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CameraActiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
