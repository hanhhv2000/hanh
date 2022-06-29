import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GridsterConfig, GridsterItem } from 'angular-gridster2';
import { Subscription } from 'rxjs';
import { GeneralService } from 'src/app/services/general.service';
import { spiner_sig } from '../share-data';
import { ShareDataService } from '../share-data.service';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit, OnInit {
  options: GridsterConfig;
  dashboard: Array<GridsterItem>;
  data = [];
  subscription: Subscription;
  sideBarOpen = false;
  downloadingFile: boolean = true;
  khoa: any = [];
  sig: spiner_sig;
  insideHTML = `<p>
  abcxyz
</p>`
  constructor(private ser: ShareDataService, private router: Router, private cammanager: CamStatusManagerService) {
    console.log('Dashboard component constructor');
    // this.subscription = this.ser.currentDetail.subscribe(data => {
    //   this.khoa = <any>data;
    //   if (this.khoa.signal) {
    //     this.downloadingFile = false;
    //   }
    // });
    this.subscription = this.ser.currentSig.subscribe(msg => {
      this.sig = msg
      //   console.log(this.sig);
      if (this.sig.signal) {
        this.downloadingFile = false;
      }
    });

  }

  closeModal(myModal) {
    myModal.close();
    console.log('abc');
  }
  itemChange(item, itemComponent) {
    console.info('itemChanged', item, itemComponent);
  }

  itemResize(item, itemComponent) {
    console.info('itemResized', item, itemComponent);
  }

  ngOnInit() {
    this.cammanager.startSocket();
    // this.options = {
    //   itemChangeCallback: this.itemChange,
    //   itemResizeCallback: this.itemResize,
    // };

    // this.dashboard = [
    //   { cols: 2, rows: 1, y: 0, x: 0 },
    //   { cols: 2, rows: 2, y: 0, x: 2 }
    // ];

  }

  ngAfterViewInit() {
    //this.router.navigate(['dashboard/display-cam']);
    console.log(`Current route: ${this.router.url}`);
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  changedOptions() {
    this.options.api.optionsChanged();
  }

  removeItem(item) {
    this.dashboard.splice(this.dashboard.indexOf(item), 1);
  }

  handleResults(searchObj) {
    this.data = searchObj;
    console.log(this.data);
  }
}
