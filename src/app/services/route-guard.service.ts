import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthService } from './auth.service';
import { ShareDataService } from '../pages/share-data.service';
import { AppConfigService } from './app-config.service';
import { GeneralService } from './general.service';

@Injectable({
  providedIn: 'root'
})
export class RouteGuardService implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router,
    private ser: ShareDataService,
    private appConfig: AppConfigService,
    private general: GeneralService
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    console.log('Bắt link:', route.data.link)
    //clear current preset data if available
    try {

      if (route.data.link.includes('display-cam')) {
        this.ser.currentPlayingPreset = null;
        setTimeout(() => {
          this.ser.transferData('Live', 'Live');
        }, 100);
      } else if (route.data.link.includes('playback')) {
        setTimeout(() => {
          this.ser.transferData('Playback', 'Playback');
        }, 100);
      } else if (route.data.link.includes('cut-pictures')) {
        setTimeout(() => {
          this.ser.transferData('cutVideo', 'cutVideo');
        }, 100);
      } else if (route.data.link.includes('bando')) {
        setTimeout(() => {
          this.ser.transferData('Bando', 'Bando');
        }, 100);
      } else if (route.data.link.includes('quantri')) {
        setTimeout(() => {
          this.ser.transferData('Admin', 'Admin');
        }, 100);
      }

    } catch (error) {

    }
    if (!this.auth.userInfo) {
      console.log('Route guard activated!');
      return this.router.parseUrl('/login');
    }
    else {
      try {
        //  console.log(this.auth.userInfo.userData)
        if (route.data.link != null || route.data.link != undefined) {
          if (!route.data.link.includes('change-password') && this.appConfig.isCheckFirstTimeChangePass) {
            if ((this.auth.userInfo.userData?.changedPasswordFirstTime == null) ||
              (this.auth.userInfo.userData?.changedPasswordFirstTime != null && !this.auth.userInfo.userData?.changedPasswordFirstTime)) {
              //kiem tra xem da doi tk lan dau hay chua
              this.router.navigate(['/dashboard/quantri/change-password']);
              console.log('Chưa đổi pass lần đầu')
            }
          } else {
            return this.general.checkIfHasMenuAccess(route.data.link);
          }
        }

      } catch (error) {
        console.log(error)
      }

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
