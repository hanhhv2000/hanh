import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AppConfigService } from './app-config.service';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GeneralService {
  isLogin = false;
  // userData
  APIUrl = 'http://10.70.123.100:8086/api/';
  constructor(private http: HttpClient,private router: Router, private globalConfig: AppConfigService, private auth: AuthService) { }
  token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiJzdXBlcjEiLCJpYXQiOjE2NTMzNzY4MzcsImV4cCI6MTY4NDkzNDQzN30.TXGAHAbf02oua-RkQ8B0BYZlLbbxxdr22FQl5M5yu_8';
  logout() {
    this.isLogin = false;
    (this.globalConfig.isPersistentData ? localStorage : sessionStorage).removeItem('userData');
    this.router.navigate(['/home'], { queryParams: { clearHistory: true } });
  }

  checkIfUserHasRightToThisRoute(routeToCheck:any) {
    // console.log(routeToCheck)
    return true;
  }

  getSendMjpegLink(ccid:any, input:any) {
    return `http://127.0.0.1:1111/send_mjpeg/${ccid}/@@@${input}`
  }
  getPlayMejpegLink(ccid:any) {
    return `http://127.0.0.1:1111/get_mjpeg/${ccid}`
  }

  checkIfHasMenuAccess(path:any) {
    // let menuList = this.auth.userRoles.filter(e => e.assetType == 'menu');
    // // console.log('menu', menuList);
    // let check = false;
    // menuList.forEach(menu => {
    //   if (menu.api === path)
    //     check = true;
    // });
    // console.log('Quyền Menu: ' + path + " " + check)
    // return check;
    return true
  }
  downloadFile(url: string): Observable<Blob> {
    return this.http.get(url, { responseType: 'blob' });
  }
  downloadFileMP4(url: string): Observable<any> {
    return this.http.get(url, {
      responseType: 'blob',
      observe: 'events',
      reportProgress: true
    });
  }
}
