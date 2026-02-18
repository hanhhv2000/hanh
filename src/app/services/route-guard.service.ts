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


  const childData = route.firstChild && route.firstChild.routeConfig?.data
    ? route.firstChild.routeConfig.data['link']
    : null;

  const parentData = route.routeConfig?.data
    ? route.routeConfig.data['link']
    : null;

  const link = childData || parentData || null;

  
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
 
      if (!auth.userInfo?.token) {
        return router.createUrlTree(['/login']);
      }

      return general.checkIfHasMenuAccess(route.data?.['link']);

 
}
// }
