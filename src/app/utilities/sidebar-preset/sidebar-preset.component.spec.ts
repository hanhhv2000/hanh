import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarPresetComponent } from './sidebar-preset.component';

describe('SidebarPresetComponent', () => {
  let component: SidebarPresetComponent;
  let fixture: ComponentFixture<SidebarPresetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SidebarPresetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SidebarPresetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
