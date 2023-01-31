import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CutPicturesComponent } from './cut-pictures.component';

describe('CutPicturesComponent', () => {
  let component: CutPicturesComponent;
  let fixture: ComponentFixture<CutPicturesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CutPicturesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CutPicturesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
