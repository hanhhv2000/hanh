import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildsequenceComponent } from './childsequence.component';

describe('ChildsequenceComponent', () => {
  let component: ChildsequenceComponent;
  let fixture: ComponentFixture<ChildsequenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildsequenceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChildsequenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
