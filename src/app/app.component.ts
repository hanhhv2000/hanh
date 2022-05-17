import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ShareDataService } from './pages/share-data.service';
//import { ApiService } from './services/api.service';
import { GeneralService } from './services/general.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  constructor(private router: Router, private generalService: GeneralService, private ser: ShareDataService) {
  }
  subscription: Subscription;
  headerAndFooter = true;
  sideBarOpen = false;
  downloadingFile: boolean = true;
  khoa: any = [];

  ngOnInit(): void {
    this.getSavedUserInfo();
    this.isHeaderFooterDisplayable();
    this.subscription = this.ser.currentDetail.subscribe(data => {

      // console.log('sdgf', data)
      this.khoa = <any>data;
      if (this.khoa.signal) {
        this.downloadingFile = false;
        //this.GridDefault();
        // console.log(this.khoa.signal);
      }
    });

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
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  isHeaderFooterDisplayable() {
    // this.router.events.subscribe((event) => {
    //   if (event instanceof NavigationEnd) {
    //     // console.log(event.url)
    //     if (event.url.includes('dashboard')) {
    //       this.headerAndFooter = true;
    //     } else {
    //       this.headerAndFooter = false;
    //     }
    //   }
    // });
  }

}
