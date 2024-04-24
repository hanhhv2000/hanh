import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportTuyenduongComponent } from './ImportTuyenduongComponent';

describe('ImportTuyenduongComponent', () => {
  let component: ImportTuyenduongComponent;
  let fixture: ComponentFixture<ImportTuyenduongComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ImportTuyenduongComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ImportTuyenduongComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
