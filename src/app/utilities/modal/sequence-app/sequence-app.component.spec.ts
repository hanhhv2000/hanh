import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SequenceAppComponent } from './sequence-app.component';

describe('SequenceAppComponent', () => {
  let component: SequenceAppComponent;
  let fixture: ComponentFixture<SequenceAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SequenceAppComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SequenceAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
