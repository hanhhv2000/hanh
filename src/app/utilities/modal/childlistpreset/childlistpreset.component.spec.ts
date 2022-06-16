import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildlistpresetComponent } from './childlistpreset.component';

describe('ChildlistpresetComponent', () => {
  let component: ChildlistpresetComponent;
  let fixture: ComponentFixture<ChildlistpresetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildlistpresetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChildlistpresetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
