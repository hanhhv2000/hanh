import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChitietTuyenduongComponent } from './chitiet-tuyenduong.component';

describe('ChitietTuyenduongComponent', () => {
  let component: ChitietTuyenduongComponent;
  let fixture: ComponentFixture<ChitietTuyenduongComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChitietTuyenduongComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChitietTuyenduongComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
