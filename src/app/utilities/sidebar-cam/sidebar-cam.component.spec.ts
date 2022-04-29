import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarCamComponent } from './sidebar-cam.component';

describe('SidebarCamComponent', () => {
  let component: SidebarCamComponent;
  let fixture: ComponentFixture<SidebarCamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SidebarCamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SidebarCamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
