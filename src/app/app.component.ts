import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

import { ApiService } from './services/api.service';
import { AppConfigService } from './services/app-config.service';
import { AuthService } from './services/auth.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(
    private router: Router,
    private titleService: Title,
    private api: ApiService,
    private appConfig: AppConfigService,
    private auth: AuthService,
  ) { }

  async ngOnInit() {
    // console.log('App init');

    this.titleService.setTitle(this.appConfig.appTitle);
    window.nw?.Window?.get().maximize();

    if (!environment.production) {
      console.debug(`Current route: ${this.router.url}`);
      window.nw?.Window?.get().showDevTools();
    }

    // Last session still valid, get latest user info and save to cache
    if (this.auth.userInfo) {
      try {
        const res = await this.api.getUserByUsername(this.auth.userInfo.userId);

        if (res.code === 1) {
          console.log('Get latest user info, updating cache...');

          const {
            username: userId,
            email,
            name,
            phoneNumber,
            orgId,
            birthday,
            roleIds,
            userData,
            status
          } = res.data;

          this.auth.updateUserInfoInCache({
            userId,
            email,
            name,
            phoneNumber,
            orgId,
            birthday,
            roleIds,
            userData,
            status,
          });
        } else { // Fail to get user info, logout for sure
          try {
            console.log('Fail to get user info, force logout last session');
            await this.api.logout(this.auth.userInfo.userId, this.auth.userInfo.token);
          } catch (err) {
            console.log(JSON.stringify(err));
          } finally {
            this.auth.clearCache();
          }
        }
      } catch (e) {
        if (e.response.status === 403) { // Token expired by server
          this.auth.clearCache();
        } else {
          throw e;
        }
      }
    }

    this.router.initialNavigation();
  }

}
