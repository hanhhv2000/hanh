import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapnhatVaitroUserComponent } from './capnhat-vaitro-user.component';

describe('CapnhatVaitroUserComponent', () => {
  let component: CapnhatVaitroUserComponent;
  let fixture: ComponentFixture<CapnhatVaitroUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CapnhatVaitroUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CapnhatVaitroUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
