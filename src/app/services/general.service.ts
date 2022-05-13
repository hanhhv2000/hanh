import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {
  isLogin = false;
  userData
  APIUrl = 'http://10.70.123.6:8086/api/';
  constructor(private router: Router) { }
  token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiJzdXBlcjEiLCJpYXQiOjE2NTI0MTM3MTIsImV4cCI6MTY4Mzk3MTMxMn0.fJOaGsVdcMPWaSyvhymC-usrkfw8Xf8C8pmVRM4PG2A';
  logout() {
    this.isLogin = false;
    localStorage.removeItem('userData');
    this.router.navigate(['/home'], { queryParams: { clearHistory: true } });
  }

  checkIfUserHasRightToThisRoute(routeToCheck) {
    console.log(routeToCheck)
    return true;
  }

}
