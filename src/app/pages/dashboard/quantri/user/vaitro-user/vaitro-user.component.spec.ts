import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VaitroUserComponent } from './vaitro-user.component';

describe('VaitroUserComponent', () => {
  let component: VaitroUserComponent;
  let fixture: ComponentFixture<VaitroUserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VaitroUserComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VaitroUserComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
