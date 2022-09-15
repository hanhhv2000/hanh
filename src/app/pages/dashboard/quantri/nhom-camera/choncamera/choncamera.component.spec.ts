import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChoncameraComponent } from './choncamera.component';

describe('ChoncameraComponent', () => {
  let component: ChoncameraComponent;
  let fixture: ComponentFixture<ChoncameraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChoncameraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChoncameraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
