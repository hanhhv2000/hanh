import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SequenceAppChildComponent } from './sequence-app-child.component';

describe('SequenceAppChildComponent', () => {
  let component: SequenceAppChildComponent;
  let fixture: ComponentFixture<SequenceAppChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SequenceAppChildComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SequenceAppChildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
