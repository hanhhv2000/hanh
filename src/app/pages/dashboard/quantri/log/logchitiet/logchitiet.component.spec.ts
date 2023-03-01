import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogchitietComponent } from './logchitiet.component';

describe('LogchitietComponent', () => {
  let component: LogchitietComponent;
  let fixture: ComponentFixture<LogchitietComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LogchitietComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LogchitietComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
