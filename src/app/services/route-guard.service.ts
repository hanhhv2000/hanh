import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RouteGuardService {

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  canActivate(route: ActivatedRouteSnapshot) {
    if (!this.auth.userInfo) {
      this.router.navigate(['login']);
      return false;
    } else {
      if (Object.keys(route.data).length === 0) {
        return true;
      } else {
        // console.log(route.data.link)
        // if (this.auth.checkIfUserHasRightToThisRoute(route.data.link)) {
        //   return true;
        // } else {
        //   this.router.navigate(['home']);
        //   return false;
        // }
      }
    }
  }
}
