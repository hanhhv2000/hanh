import { TestBed } from '@angular/core/testing';

import { routeGuard } from './route-guard.service';

describe('routeGuard', () => {
  let service:any= routeGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(routeGuard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
