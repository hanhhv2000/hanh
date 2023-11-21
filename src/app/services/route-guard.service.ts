import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthService } from './auth.service';
import { ShareDataService } from '../pages/share-data.service';

@Injectable({
  providedIn: 'root'
})
export class RouteGuardService implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router,
    private ser:ShareDataService
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    //clear current preset data if available
    try {
      if(route.data.link.includes('display-cam'))
      this.ser.currentPlayingPreset = null;
      console.log(route.data)
    } catch (error) {
      
    }
    if (!this.auth.userInfo) {
      console.log('Route guard activated!');
      return this.router.parseUrl('/login');
    } else {
      return true;
      // if (Object.keys(route.data).length === 0) {
      //   return true;
      // } else {
      //   console.log(route.data.link)
      //   if (this.auth.checkIfUserHasRightToThisRoute(route.data.link)) {
      //     return true;
      //   } else {
      //     this.router.navigate(['home']);
      //     return false;
      //   }
      // }
    }
  }
}
