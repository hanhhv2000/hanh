import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ShareDataService } from './pages/share-data.service';
import { CamStatusManagerService } from './services/cam-status-manager.service';
//import { ApiService } from './services/api.service';
import { GeneralService } from './services/general.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  constructor(private router: Router, private generalService: GeneralService, private cammanager: CamStatusManagerService) {
  }
  headerAndFooter = true;

  ngOnInit(): void {
    this.getSavedUserInfo();
    this.cammanager.startSocket();
  }

  async getSavedUserInfo() {
    let userData = await localStorage.getItem('userData');
    try {
      if (userData) {
        this.generalService.isLogin = true;
      }
    } catch (error) {
      console.log('Ko có thông tin local của user')
    }
    finally {
      this.router.initialNavigation();
    }
  }
}
