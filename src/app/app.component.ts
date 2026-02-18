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
import { UpdateModalComponent } from './shared/components/update-modal/update-modal.component';

declare var onOffFullScreen: Function;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  @ViewChild('resizeBtn') resizeBtn!: HeaderComponent;
   @ViewChild('modalupdate') modalupdate!: UpdateModalComponent;
  private subscription: Subscription[] = [];

  constructor(

    private router: Router,
    private titleService: Title,
    private api: ApiService,
    private appConfig: AppConfigService,
    private auth: AuthService,
    private ser: ShareDataService,
    private cam_status_manager: CamStatusManagerService,

  ) { }

  async ngOnInit() {
    // console.log("window.electron =", (window as any).electron);
     window.electron?.rendererReady(); 
    (window as any).electron?.onUpdateStatus((status: string) => {
      // console.log("🔥 RECEIVED:", status);
      // this.modalupdate.showModal(status);
    });
     this.titleService.setTitle(this.appConfig.appTitle);
    (window as any).nw?.Window?.get().maximize();

    if (!environment.production) {
      // (window as any).nw?.Window?.get().showDevTools();
    }
    this.subscription.push(this.ser.subscribe('onResize', d => {
      setTimeout(() => {
        onOffFullScreen();
      }, 200);
    }));

    if (this.auth.userInfo) {
      this.cam_status_manager.startSocket(this.auth.userInfo.token);
    }

    this.router.initialNavigation();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }

}