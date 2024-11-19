import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkTamxaComponent } from './link-tamxa.component';

describe('LinkTamxaComponent', () => {
  let component: LinkTamxaComponent;
  let fixture: ComponentFixture<LinkTamxaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LinkTamxaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LinkTamxaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
