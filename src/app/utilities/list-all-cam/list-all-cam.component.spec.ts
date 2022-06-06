import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAllCamComponent } from './list-all-cam.component';

describe('ListAllCamComponent', () => {
  let component: ListAllCamComponent;
  let fixture: ComponentFixture<ListAllCamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListAllCamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAllCamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
