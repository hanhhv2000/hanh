import { Component } from '@angular/core';
import { ShareDataService } from '../../services/share-data.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { spiner_sig } from '../../services/share-data';
import { HeaderComponent } from '../../utilities/header/header.component';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  // imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  
})
export class DashboardComponent {
 subscription: Subscription[]=[];
  sideBarOpen = false;
  downloadingFile: boolean = true;
  // khoa: any = [];
  sig: spiner_sig= {signal:false};

  constructor(private ser: ShareDataService, private router: Router) {
    console.log('Dashboard component constructor');
    this.subscription.push(this.ser.currentSig.subscribe(msg => {
      this.sig = msg
      //  console.log(this.sig.signal);
      if (this.sig.signal) {
        this.downloadingFile = false;
      }
      // console.log(this.downloadingFile);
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

  // handleResults(searchObj) {
  //   this.data = searchObj;
  //   console.log(this.data);
  // }
  onActivate(componentRef:any) {
    //   console.log(componentRef);
  }
}
