import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildpresetComponent } from './childpreset.component';

describe('ChildpresetComponent', () => {
  let component: ChildpresetComponent;
  let fixture: ComponentFixture<ChildpresetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildpresetComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChildpresetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
