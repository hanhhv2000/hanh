import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NhomCameraComponent } from './nhom-camera.component';

describe('NhomCameraComponent', () => {
  let component: NhomCameraComponent;
  let fixture: ComponentFixture<NhomCameraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NhomCameraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NhomCameraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
