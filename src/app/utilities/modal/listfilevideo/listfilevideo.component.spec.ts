import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListfilevideoComponent } from './listfilevideo.component';

describe('ListfilevideoComponent', () => {
  let component: ListfilevideoComponent;
  let fixture: ComponentFixture<ListfilevideoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListfilevideoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListfilevideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
