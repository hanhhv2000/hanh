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
  token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiJzdXBlcjEiLCJpYXQiOjE2NTI5NTQ0OTMsImV4cCI6MTY4NDUxMjA5M30.I-WPRRO7bYZzfNhp0OQeoTTcCmROGsq2ZYOoRrYmpEw';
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
