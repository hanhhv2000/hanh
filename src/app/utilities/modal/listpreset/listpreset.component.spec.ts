import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListpresetComponent } from './listpreset.component';

describe('ListpresetComponent', () => {
  let component: ListpresetComponent;
  let fixture: ComponentFixture<ListpresetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListpresetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListpresetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
