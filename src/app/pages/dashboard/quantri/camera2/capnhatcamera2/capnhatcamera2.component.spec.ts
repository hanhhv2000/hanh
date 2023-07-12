import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Capnhatcamera2Component } from './capnhatcamera2.component';

describe('Capnhatcamera2Component', () => {
  let component: Capnhatcamera2Component;
  let fixture: ComponentFixture<Capnhatcamera2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Capnhatcamera2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(Capnhatcamera2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
