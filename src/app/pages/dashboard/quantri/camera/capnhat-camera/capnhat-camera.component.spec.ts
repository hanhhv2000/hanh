import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatCameraComponent } from './capnhat-camera.component';

describe('CapnhatCameraComponent', () => {
  let component: CapnhatCameraComponent;
  let fixture: ComponentFixture<CapnhatCameraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatCameraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatCameraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
