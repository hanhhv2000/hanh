import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaybackTimelineComponent } from './playback-timeline.component';

describe('PlaybackTimelineComponent', () => {
  let component: PlaybackTimelineComponent;
  let fixture: ComponentFixture<PlaybackTimelineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlaybackTimelineComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaybackTimelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
