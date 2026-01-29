import { Component } from '@angular/core';
import { ShareDataService } from '../../services/share-data.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { spiner_sig } from '../../services/share-data';
// import { HeaderComponent } from '../../utilities/header/header.component';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  
})
export class DashboardComponent {
 subscription: Subscription[]=[];
  sideBarOpen = false;
  downloadingFile: boolean = true;
  sig: spiner_sig= {signal:false};

  constructor(private ser: ShareDataService, private router: Router) {
     this.subscription.push(this.ser.currentSig.subscribe(msg => {
      this.sig = msg
      if (this.sig.signal) {
        this.downloadingFile = false;
      }

    }));
    this.subscription.push(this.ser.subscribe('resizeSignal', d => {
      if (d)
        this.downloadingFile = false;
    }))

  }

  ngOnInit() {

  }

  ngAfterViewInit() {
    //this.router.navigate(['dashboard/display-cam']);
    console.debug(`Current route: ${this.router.url}`);
  }

  ngOnDestroy() {
   if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }

  changedOptions() {
    // this.options.api.optionsChanged();
  }

  removeItem(item:any) {
    // this.dashboard.splice(this.dashboard.indexOf(item), 1);
  }

  onActivate(componentRef:any) {
    //   console.log(componentRef);
  }
}
