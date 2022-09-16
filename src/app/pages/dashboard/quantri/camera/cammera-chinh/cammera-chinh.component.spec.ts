import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CammeraChinhComponent } from './cammera-chinh.component';

describe('CammeraChinhComponent', () => {
  let component: CammeraChinhComponent;
  let fixture: ComponentFixture<CammeraChinhComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CammeraChinhComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CammeraChinhComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
