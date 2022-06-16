import { ComponentFixture, TestBed } from '@angular/core/testing';

import { XacnhanComponent } from './xacnhan.component';

describe('XacnhanComponent', () => {
  let component: XacnhanComponent;
  let fixture: ComponentFixture<XacnhanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ XacnhanComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(XacnhanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
