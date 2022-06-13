import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CameraTreeListComponent } from './camera-tree-list.component';

describe('CameraTreeListComponent', () => {
  let component: CameraTreeListComponent;
  let fixture: ComponentFixture<CameraTreeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CameraTreeListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CameraTreeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
