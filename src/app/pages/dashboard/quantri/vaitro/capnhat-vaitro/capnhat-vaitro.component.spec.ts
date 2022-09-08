import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatVaitroComponent } from './capnhat-vaitro.component';

describe('CapnhatVaitroComponent', () => {
  let component: CapnhatVaitroComponent;
  let fixture: ComponentFixture<CapnhatVaitroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatVaitroComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatVaitroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
