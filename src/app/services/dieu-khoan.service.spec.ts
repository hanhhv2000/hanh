import { TestBed } from '@angular/core/testing';

import { DieuKhoanService } from './dieu-khoan.service';

describe('DieuKhoanService', () => {
  let service: DieuKhoanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DieuKhoanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
