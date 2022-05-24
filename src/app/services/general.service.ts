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
  token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiJzdXBlcjEiLCJpYXQiOjE2NTMzNTc2MTYsImV4cCI6MTY4NDkxNTIxNn0.4LAWWVhs8eceDEFSpbOXRtCptsiPt6CRbX2JuXVVzNE';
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
