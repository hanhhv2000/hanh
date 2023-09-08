import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmpComponent } from './rtmp.component';

describe('RtmpComponent', () => {
  let component: RtmpComponent;
  let fixture: ComponentFixture<RtmpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RtmpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RtmpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
