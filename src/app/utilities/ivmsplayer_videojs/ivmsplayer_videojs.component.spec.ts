import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IvmsplayerVideoJSComponent } from './ivmsplayer_videojs.component';

describe('IvmsplayerVideoJSComponent', () => {
  let component: IvmsplayerVideoJSComponent;
  let fixture: ComponentFixture<IvmsplayerVideoJSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IvmsplayerVideoJSComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IvmsplayerVideoJSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
