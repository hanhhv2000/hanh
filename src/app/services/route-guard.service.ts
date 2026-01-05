import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';
import { ShareDataService } from './share-data.service';
import { AppConfigService } from './app-config.service';
import { GeneralService } from './general.service';

export const routeGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const ser = inject(ShareDataService);
  const appConfig = inject(AppConfigService);
  const general = inject(GeneralService);

  // const link = child?.data?.['link'] || route.data?.['link'] || '';

  const childData = route.firstChild && route.firstChild.routeConfig?.data
    ? route.firstChild.routeConfig.data['link']
    : null;

  // fallback: lấy từ route cha
  const parentData = route.routeConfig?.data
    ? route.routeConfig.data['link']
    : null;

  const link = childData || parentData || null;

  console.log("URL:", state.url);
  console.log("data.link:", link, auth);

  try {
    if (link == 'display-cam') {
      ser.currentPlayingPreset = null;
      setTimeout(() => {
        ser.transferData('Live', 'Live');
      }, 100);
    } else if (route.data?.['link'].includes('playback')) {
      setTimeout(() => {
        ser.transferData('Playback', 'Playback');
      }, 100);
    } else if (route.data?.['link'].includes('presets')) {
      setTimeout(() => {
        ser.transferData('Presets', 'Presets');
      }, 100);
    }

  } catch (error) {

  }
  // if (!auth.userInfo?.token) {
  //   return router.parseUrl('/login');
  // }
  // else {
  
      //  console.log(this.auth.userInfo.userData)
      // if (route.data?.['link'] != null || route.data?.['link'] != undefined) {
      //   if (!route.data?.['link'].includes('change-password') && appConfig.isCheckFirstTimeChangePass) {
      //     if ((auth.userInfo.userData?.changedPasswordFirstTime == null) ||
      //       (auth.userInfo.userData?.changedPasswordFirstTime != null && !auth.userInfo.userData?.changedPasswordFirstTime)) {
      //       //kiem tra xem da doi tk lan dau hay chua
      //       router.navigate(['/dashboard/quantri/change-password']);
      //       console.log('Chưa đổi pass lần đầu')
      //     }
      //   } else {
      //     return general.checkIfHasMenuAccess(route.data?.['link']);
      //   }
      // }
      if (!auth.userInfo?.token) {
        return router.createUrlTree(['/login']);
      }

      // if ( appConfig.isCheckFirstTimeChangePass ) {
      //   const changed = auth.userInfo.userData?.changedPasswordFirstTime;
      //   if (!changed) {
      //     return router.createUrlTree(['/dashboard/quantri/change-password']);
      //   }
      // }

      return general.checkIfHasMenuAccess(route.data?.['link']);

    // } catch (error) {
    //   console.log(error)
    // }
    // return true;

  // }
}
// }
