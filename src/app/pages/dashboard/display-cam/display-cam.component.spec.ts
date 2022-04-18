import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayCamComponent } from './display-cam.component';

describe('DisplayCamComponent', () => {
  let component: DisplayCamComponent;
  let fixture: ComponentFixture<DisplayCamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DisplayCamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DisplayCamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
