import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChonVaitroComponent } from './chon-vaitro.component';

describe('ChonVaitroComponent', () => {
  let component: ChonVaitroComponent;
  let fixture: ComponentFixture<ChonVaitroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChonVaitroComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChonVaitroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
