import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChonquyenComponent } from './chonquyen.component';

describe('ChonquyenComponent', () => {
  let component: ChonquyenComponent;
  let fixture: ComponentFixture<ChonquyenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChonquyenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChonquyenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
