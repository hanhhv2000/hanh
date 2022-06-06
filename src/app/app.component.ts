import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';

import { ApiService } from './services/api.service';
import { AppConfigService } from './services/app-config.service';
import { AuthService } from './services/auth.service';
import { environment } from 'src/environments/environment';
// import { CamStatusManagerService } from './services/cam-status-manager.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit, OnInit {

  constructor(
    private router: Router,
    private titleService: Title,
    private api: ApiService,
    private appConfig: AppConfigService,
    private auth: AuthService,
    // private cammanager: CamStatusManagerService,
  ) { }

  async ngOnInit() {
    console.log('App init');
    this.titleService.setTitle(this.appConfig.appTitle);
    // this.cammanager.startSocket();

    // Last session still valid, get latest user info and save to cache
    if (this.auth.userInfo) {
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
        this.api.logout(this.auth.userInfo.userId, this.auth.userInfo.token);
        console.log('Fail to get user info, force logout last session');
        this.auth.userToLogout = null;
        this.auth.tokenToLogout = null;
        this.auth.userInfo = null;
      }
    }

    this.router.initialNavigation();
  }

  ngAfterViewInit() {
    if (!environment.production) {
      console.log(`Current route: ${this.router.url}`);
      window.nw.Window.get().maximize();
      window.nw.Window.get().showDevTools();
    }
  }

}
