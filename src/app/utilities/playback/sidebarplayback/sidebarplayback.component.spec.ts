import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarplaybackComponent } from './sidebarplayback.component';

describe('SidebarplaybackComponent', () => {
  let component: SidebarplaybackComponent;
  let fixture: ComponentFixture<SidebarplaybackComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SidebarplaybackComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SidebarplaybackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
