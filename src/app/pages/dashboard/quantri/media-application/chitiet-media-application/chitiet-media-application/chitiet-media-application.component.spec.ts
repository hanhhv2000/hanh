import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChitietMediaApplicationComponent } from './chitiet-media-application.component';

describe('ChitietMediaApplicationComponent', () => {
  let component: ChitietMediaApplicationComponent;
  let fixture: ComponentFixture<ChitietMediaApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChitietMediaApplicationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChitietMediaApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
