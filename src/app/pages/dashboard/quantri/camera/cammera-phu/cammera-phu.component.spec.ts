import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CammeraPhuComponent } from './cammera-phu.component';

describe('CammeraPhuComponent', () => {
  let component: CammeraPhuComponent;
  let fixture: ComponentFixture<CammeraPhuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CammeraPhuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CammeraPhuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
