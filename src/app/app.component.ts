import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ApiService } from './services/api.service';
import { AppConfigService } from './services/app-config.service';
import { AuthService } from './services/auth.service';
import { Subscription } from 'rxjs';
import { CamStatusManagerService } from './services/cam-status-manager.service';
import { ShareDataService } from './services/share-data.service';
import { environment } from '../environments/environment';
import { HeaderComponent } from './utilities/header/header.component';
// app.component.ts
//import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

declare var onOffFullScreen: Function;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  // @Output('dataResize') dataResize = new EventEmitter<any>();
  @ViewChild('resizeBtn') resizeBtn!: HeaderComponent;
  private subscription: Subscription[] =[];

  constructor(
    //  private breakpointObserver: BreakpointObserver,
    private router: Router,
    private titleService: Title,
    private api: ApiService,
    private appConfig: AppConfigService,
    private auth: AuthService,
    private ser: ShareDataService,
    private cam_status_manager: CamStatusManagerService,
    // private elementRef: ElementRef
  ) { }

  async ngOnInit() {
    console.log('App init');
    this.titleService.setTitle(this.appConfig.appTitle);
    (window as any).nw?.Window?.get().maximize();
    // this.router.events.subscribe((val) => {
    //   // see also 
    //   console.log('Path Hiện tại', val)
    // });
    if (!environment.production) {
      console.debug(`Current route: ${this.router.url}`);
      (window as any).nw?.Window?.get().showDevTools();
    }
    this.subscription.push(this.ser.subscribe('onResize', d => {
      setTimeout(() => {
        onOffFullScreen();
      }, 200);
    }));

    // Last session still valid, get latest user info and save to cache
    if (this.auth.userInfo) {
    
      this.cam_status_manager.startSocket(this.auth.userInfo.token);
    }
    // this.cam_status_manager.startSocket(this.auth.userInfo.token);
    this.router.initialNavigation();
  }
  // emitChangeValue(d) {
  //   this.dataResize.emit({ d });
  // }
  ngOnDestroy(): void {
     if (this.subscription) {
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
  }
  // changeBtn() {
  //   //  let el = this.resizeBtn.button.nativeElement;
  //   let ele = document.getElementsByClassName('btn')[0].children;
  //   console.log(ele)
  // }
//   ngAfterViewInit() {
//     this.elementRef.nativeElement.ownerDocument
//         .body.style.backgroundColor ='blue';
// }
}