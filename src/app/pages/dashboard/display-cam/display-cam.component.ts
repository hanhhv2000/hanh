import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CompactType, DisplayGrid, GridsterConfig, GridsterItem, GridsterItemComponentInterface, GridType } from 'angular-gridster2';
import { Alert } from 'selenium-webdriver';
import '@cds/core/icon/register.js';
import { ClarityIcons, userIcon } from '@cds/core/icon';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { resize_scr, ShareData, spiner_sig } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
//import { AppComponent } from 'src/app/app.component';
import { ToastrService } from 'ngx-toastr';
import { ConfirmModalComponent } from 'src/app/utilities/confirm-modal/confirm-modal.component';

interface Style {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-display-cam',
  templateUrl: './display-cam.component.html',
  styleUrls: ['./display-cam.component.css']
})
export class DisplayCamComponent implements OnInit, OnDestroy {
  // options: GridsterConfig;


  @ViewChild('confirmModal') modal: ConfirmModalComponent;
  modalContent = 'Thông báo ABC';
  modalTitle = "title"
  @Input() public resultList: Array<any> = [];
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


  constructor(private ser: ShareDataService, private toast: ToastrService) {
  }
  sharedData: ShareData = null;
  subscription: Subscription;
  // khoa: spiner_sig;
  resize: resize_scr;

  options: GridsterConfig = {
    gridType: GridType.Fit,
    // itemResizeCallback: (item: GridsterItem, itemComponent: GridsterItemComponentInterface) => {
    //   this.updateSizeOnServer(item, itemComponent);},
    // itemInitCallback: ((item: GridsterItem, itemComponent: GridsterItemComponentInterface) => {
    //   window.dispatchEvent(new Event('resize'));  // to reisize respective charts 
    // }),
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
    // fixedColWidth: 105,
    // fixedRowHeight: 105,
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

  modalHit(e) {
    console.log(e)
  }
  ngOnInit() {
    //  console.log(this.apiservice.APIUrl);
    // this.options.maxCols = 2;
    // this.options.maxRows = 2;
    // this.dashboard = [
    //   { cols: 1, rows: 1, y: 0, x: 0 },
    //   { cols: 1, rows: 1, y: 0, x: 1 },
    //   { cols: 1, rows: 1, y: 1, x: 0 },
    //   { cols: 1, rows: 1, y: 1, x: 1 }
    // ];
    // this.subscription = this.ser.currentDetail.subscribe((data) => (this.sharedData = data)  );
    this.GridDefault();
    this.ReceiveData();
    // this.subscription = this.ser.currentDetail.subscribe(data => {
    //   this.sharedData = <any>data;
    //   // console.log(this.sharedData);
    //   this.options.maxCols = this.sharedData.cols;
    //   this.options.maxRows = this.sharedData.rows;
    //   this.dashboard = this.sharedData.dashboard;
    //   this.playerConfig = this.sharedData.playerConfig;
    //   this.downloadingFile = this.sharedData.complete;
    //   // if (this.downloadingFile) {
    //   //   this.hideloader();
    //   // }
    //   // var contentWindow: HTMLElement = document.querySelector("gridster"); //container of the grid
    //   // this.col = Math.ceil(contentWindow.offsetWidth / 4);
    //   // this.row = Math.ceil(contentWindow.offsetHeight / 4);
    //   // console.log('width :' + contentWindow.offsetWidth + ', col:' + this.col + ',row:' + this.row);
    // if (this.options.api) {
    //   this.options.api.optionsChanged();
    // }
    // }
    //});
  }
  ngAfterViewInit() {
    // this.subscription = this.ser.currentDetail.subscribe(data => {
    //   this.khoa = <any>data;
    //   if (this.khoa.signal) {
    //     this.downloadingFile = false;
    //     //  this.ngOnInit();
    //     this.GridDefault();
    //   }
    // });
    // this.subscription = this.ser.currentDetail.subscribe(data => {
    //   this.resize = <any>data;
    //   // console.log(this.resize);
    //   this.GridResize();
    // });
    // console.log('cam done')
    // this.toast.success('hello', 'ok', {
    //   // timeOut: 3000,
    //   tapToDismiss: true
    // })
  }
  ReceiveData() {
    this.subscription = this.ser.currentDetail.subscribe(data => {
      // this.data = <any>data
      //  console.log(data);
      var s = Object.keys(data).find((key) => { return data[key] });
      // console.log(s);
      // if (s === 'signal') {
      //   this.khoa = <any>data;
      //   if (this.khoa.signal) {
      //     this.downloadingFile = false;
      //     this.GridDefault();
      //   }
      // } 
      if (s === 'playerConfig') {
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

  // playerConfig = [
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
  //     videoID: 'canvas0',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
  //     videoID: 'canvas1',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
  //     videoID: 'canvas2',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.62:80/streams/62384ff77207160013116a58/stream/62384ff77207160013116a58.m3u8',
  //     videoID: 'canvas3',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
  //     videoID: 'canvas4',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
  //     videoID: 'canvas5',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
  //     videoID: 'canvas6',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
  //     videoID: 'canvas7',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
  //     videoID: 'canvas8',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
  //     videoID: 'canvas9',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
  //     videoID: 'canvas10',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
  //     videoID: 'canvas11',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
  //     videoID: 'canvas12',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
  //     videoID: 'canvas13',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
  //     videoID: 'canvas14',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
  //     videoID: 'canvas15',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
  //     videoID: 'canvas16',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:12345q@z@ngabatanlap.cameraddns.net:1024/Streaming/Channels/01',
  //     videoID: 'canvas17',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   }
  // ];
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
}
