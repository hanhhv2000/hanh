import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatServerComponent } from './capnhat-server.component';

describe('CapnhatServerComponent', () => {
  let component: CapnhatServerComponent;
  let fixture: ComponentFixture<CapnhatServerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatServerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatServerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
