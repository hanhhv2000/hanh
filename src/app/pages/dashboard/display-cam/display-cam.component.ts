import { AfterViewInit, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CompactType, DisplayGrid, GridsterConfig, GridsterItem, GridsterItemComponentInterface, GridType } from 'angular-gridster2';
//import { Alert } from 'selenium-webdriver';
import '@cds/core/icon/register.js';
//import { ClarityIcons, userIcon } from '@cds/core/icon';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { resize_scr, ShareData, spiner_sig, User } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
import { ToastrService } from 'ngx-toastr';
import { FloatingActionButton } from 'ng-floating-action-menu';
import { LayoutComponent } from 'src/app/utilities/modal/layout/layout.component';
declare global {
  interface Window {
    display_cam_global_this: any;
  }
}
//import{ModalManager}


interface Style {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-display-cam',
  templateUrl: './display-cam.component.html',
  styleUrls: ['./display-cam.component.css']
})
export class DisplayCamComponent implements OnInit, AfterViewInit, OnDestroy {
  // options: GridsterConfig;
  //@ViewChild(LayoutComponent) mymodal: LayoutComponent;
  @ViewChild('layoutModal') modal: LayoutComponent;
  user: User = { firstName: "Joe", lastName: "Smith" };

  // @ViewChild('confirmModal') modal: ConfirmModalComponent;
  // modalContent = 'Thông báo ABC';
  // modalTitle = "title"
  // @Input() public resultList: Array<any> = [];
  dashboard: Array<GridsterItem> = [];
  playerConfig: any = [];
  default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  downloadingFile: boolean = true;
  //signal :
  // options: GridsterConfig;
  data = [];
  //   {value: 'steak-0', viewValue: 'Steak'},
  //   {value: 'pizza-1', viewValue: 'Pizza'},
  //   {value: 'tacos-2', viewValue: 'Tacos'},
  // ];

  config
  buttons: Array<FloatingActionButton> = [
    {
      iconClass: 'ion-plus-round', // ion-social-github',
      label: 'Thêm user Layout',
      onClick: function () {
        // this.mymodal.open(this.user);
        window.display_cam_global_this.modalHit();
      }
    },
    {
      iconClass: 'ion-social-facebook',
      label: 'follow me on facebook',
      onClick: function () { }
    },
    {
      iconClass: 'ion-social-linkedin',
      label: 'linkedin',
      onClick: function () { }
    }
  ];
  constructor(private ser: ShareDataService, private toast: ToastrService) {
    this.config = {
      placment: 'br',
      effect: 'mfb-zoomin',
      label: 'main button label',
      iconClass: 'ion-plus-round',
      activeIconClass: 'ion-close-round',
      toggle: 'click',
      buttons: this.buttons
    };
  }
  sharedData: ShareData = null;
  subscription: Subscription;
  resize: resize_scr;

  options: GridsterConfig = {
    gridType: GridType.Fit,
    margin: 2,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    enableEmptyCellClick: true,
    useTransformPositioning: true,
    //displayGrid: DisplayGrid.OnDragAndResize,
    displayGrid: 'always',
    //   scrollVertical: true,
    disableScrollHorizontal: true,
    resizable: {
      enabled: true
    },
    draggable: {
      enabled: true,
    },
    swap: true,
    pushItems: true,
    maxCols: this.col,
    maxRows: this.row
  };

  public modalHit(): void {
    this.modal.open(this.user);
  }
  ngOnInit() {
    window.display_cam_global_this = this;
    this.GridDefault();
    this.ReceiveData();
    // console.log('dfhfjghjjgh');
  }
  ngAfterViewInit() {
    // this.GridDefault();
    // this.ReceiveData();
    // this.lay.on_OK.subscribe(user => {
    //   this.user = user;
    //   this.mymodal.close();
    //   console.log(user);
    // });
  }
  ReceiveData() {
    this.subscription = this.ser.currentDetail.subscribe(data => {
      // this.data = <any>data
      // console.log(data);
      var s = Object.keys(data).find((key) => { return data[key] });
      console.log(s);
      // if (s === 'signal') {
      //   this.khoa = <any>data;
      //   if (this.khoa.signal) {
      //     this.downloadingFile = false;
      //     this.GridDefault();
      //   }
      // } 
      if (s === 'playerConfig' || s === 'dashboard') {
        this.sharedData = <any>data;
        //  console.log(this.sharedData);
        this.GridData(this.sharedData);
      }
      else {
        //  console.log(this.sharedData);
        this.resize = <any>data;
        this.GridResize();
      }
    });
  }

  GridResize() {
    this.options.api.resize();
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  GridDefault() {
    this.options.maxCols = 2;
    this.options.maxRows = 2;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 }
    ];
    // this.playerConfig = [];
    // console.log(this.dashboard);
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  GridData(datashare: ShareData) {
    this.options.maxCols = datashare.cols;
    this.options.maxRows = datashare.rows;
    this.dashboard = datashare.dashboard;
    this.playerConfig = datashare.playerConfig;
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  // private hideloader() {
  //   document.getElementById('loading')
  //     .style.display = 'none';
  // }
  isOverflowing(el) {
    return (el.offsetWidth < el.scrollWidth);
  }
  open_dialog() {
    this.modal.open(this.user);
    console.log(this.user);
  }


  changedOptions() {
    if (this.options.api && this.options.api.optionsChanged) {
      this.options.api.optionsChanged();
    }
  }
  result(event: any) {
    this.data = event.value;
    console.log(this.data);
  }

  removeItem($event: MouseEvent | TouchEvent, item): void {
    $event.preventDefault();
    $event.stopPropagation();
    this.dashboard.splice(this.dashboard.indexOf(item), 1);
  }


  checkValues(values) {
    //const result = false;
    if (this.playerConfig.length > values)
      return true;
    else
      return false;
    //console.log(result);
    // return result;

  }
  //   itemChange() {
  //     // call function to update widget here
  //     this..updateDashboard().subscribe(data=>{
  //     });
  // }
  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  layoutmodalHit(e) {
    console.log(e);
  }
}
