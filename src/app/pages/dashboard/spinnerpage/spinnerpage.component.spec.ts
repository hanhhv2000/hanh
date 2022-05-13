import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpinnerpageComponent } from './spinnerpage.component';

describe('SpinnerpageComponent', () => {
  let component: SpinnerpageComponent;
  let fixture: ComponentFixture<SpinnerpageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpinnerpageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpinnerpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
