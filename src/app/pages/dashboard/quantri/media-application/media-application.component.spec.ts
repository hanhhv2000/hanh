import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaApplicationComponent } from './media-application.component';

describe('MediaApplicationComponent', () => {
  let component: MediaApplicationComponent;
  let fixture: ComponentFixture<MediaApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MediaApplicationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MediaApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
