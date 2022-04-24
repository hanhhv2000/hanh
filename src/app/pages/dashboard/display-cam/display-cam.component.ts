import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CompactType, DisplayGrid, GridsterConfig, GridsterItem, GridsterItemComponentInterface, GridType } from 'angular-gridster2';
import { Alert } from 'selenium-webdriver';
import '@cds/core/icon/register.js';
import { ClarityIcons, userIcon } from '@cds/core/icon';
import { ApiservicesService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { ShareData } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
//import { AppComponent } from 'src/app/app.component';

interface Style {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-display-cam',
  templateUrl: './display-cam.component.html',
  styleUrls: ['./display-cam.component.css']
})
export class DisplayCamComponent implements OnInit , OnDestroy{
  // options: GridsterConfig;
  @Input() public resultList : Array <any> = [];
  dashboard: Array<GridsterItem> = [];
  playerConfig: any = [];
  default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  options: GridsterConfig;
  data =[];
  //   {value: 'steak-0', viewValue: 'Steak'},
  //   {value: 'pizza-1', viewValue: 'Pizza'},
  //   {value: 'tacos-2', viewValue: 'Tacos'},
  // ];
  constructor(private apiservice: ApiservicesService, private ser :ShareDataService) { }
  sharedData: ShareData;
  subscription: Subscription;

  // this.options = {
  //   gridType: GridType.Fit,
  //   // itemResizeCallback: (item: GridsterItem, itemComponent: GridsterItemComponentInterface) => {
  //   //   this.updateSizeOnServer(item, itemComponent);},
  //   // itemInitCallback: ((item: GridsterItem, itemComponent: GridsterItemComponentInterface) => {
  //   //   window.dispatchEvent(new Event('resize'));  // to reisize respective charts 
  //   // }),
  //   margin: 2,
  //   outerMargin: true,
  //   outerMarginTop: null,
  //   outerMarginRight: null,
  //   outerMarginBottom: null,
  //   outerMarginLeft: null,
  //   enableEmptyCellClick: true,
  //   useTransformPositioning: true,
  //   //displayGrid: DisplayGrid.OnDragAndResize,
  //   displayGrid: 'always',
  //   //   scrollVertical: true,
  //   disableScrollHorizontal: true,
  //   // fixedColWidth: 105,
  //   // fixedRowHeight: 105,
  //   resizable: {
  //     enabled: true
  //   },
  //   draggable: {
  //     enabled: true,
  //   },
  //   swap: true,
  //   pushItems: true,
  //   maxCols: this.col,
  //   maxRows: this.row
  // };

  ngOnInit() {
    this.options = {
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
    // this.styles = [
    //   { value: 'mid_1_4', viewValue: 'Middle' },
    //   { value: 'left_1_4', viewValue: 'Left' },
    //   { value: 'right_1_4', viewValue: 'Right' },
    // ];
//let tam =this.apiservice.dash_board;
    this.subscription = this.ser.currentDetail.subscribe((data) => (this.sharedData = data)  );
      console.log( this.sharedData);
    this.options.maxCols = this.sharedData.cols;
    this.options.maxRows = this.sharedData.rows;
    this.dashboard = this.sharedData.dashboard;
    this.playerConfig= this.sharedData.playerConfig;
   

    // var contentWindow: HTMLElement = document.querySelector("gridster"); //container of the grid
    // this.col = Math.ceil(contentWindow.offsetWidth / 4);
    // this.row = Math.ceil(contentWindow.offsetHeight / 4);
    // console.log('width :' + contentWindow.offsetWidth + ', col:' + this.col + ',row:' + this.row);
    if (this.options.api && this.options.api.optionsChanged) {
      this.options.api.optionsChanged();
    }
    // if (this.rb_value === 1) {
    // this.styles = [

    // ];
    // this.selectedStyle = this.styles[0].value;
    // }

  }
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
  result(event:any) {
    this.data = event.value;
    console.log(this.data);
  }

  removeItem($event: MouseEvent | TouchEvent, item): void {
    $event.preventDefault();
    $event.stopPropagation();
    this.dashboard.splice(this.dashboard.indexOf(item), 1);
  }

  addItem() {
    // debugger;
    const item: GridsterItem = { cols: 2, rows: 2, y: 0, x: 2 };
    this.dashboard.push(item);
  }
  addItem2x2() {
    this.options.maxCols = 2;
    this.options.maxRows = 2;

    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
    // console.log(this.playerConfig);
  }
  addItem3x3() {
    //  const item: GridsterItem = { cols: 2, rows: 2, y: 0, x: 2 };
    //this.col = 6;
    this.options.maxCols = 3;
    this.options.maxRows = 3;
    //if (this.options.api) { this.options.api.optionsChanged(); }
    //  this.dashboard = [];
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem3x4() {
    //  const item: GridsterItem = { cols: 2, rows: 2, y: 0, x: 2 };
    // this.col = 8;
    this.options.maxCols = 4;
    this.options.maxRows = 3;
    //if (this.options.api) { this.options.api.optionsChanged(); }
    //  this.dashboard = [];
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem4x3() {
    //  const item: GridsterItem = { cols: 2, rows: 2, y: 0, x: 2 };
    //this.col = 8;
    this.options.maxCols = 3;
    this.options.maxRows = 4;
    //if (this.options.api) { this.options.api.optionsChanged(); }
    //this.dashboard = [];
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addDefault() {
    this.options.maxCols = 1;
    this.options.maxRows = 1;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem4x4() {
    // this.col = 8;
    this.options.maxCols = 4;
    this.options.maxRows = 4;

    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem4x6() {
    // this.col = 8;
    // if (this.options.api) { this.options.api.optionsChanged(); }
    // this.columnsChanged = true;
    // this.col = 8;
    this.options.maxCols = 6;
    this.options.maxRows = 4;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 4 },
      { cols: 1, rows: 1, y: 0, x: 5 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 4 },
      { cols: 1, rows: 1, y: 1, x: 5 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 5 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 4 },
      { cols: 1, rows: 1, y: 3, x: 5 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem5x5() {
    this.options.maxCols = 5;
    this.options.maxRows = 5;

    // this.columnsChanged = true;
    // this.col = 8;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 4 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 4 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 4 },
      { cols: 1, rows: 1, y: 4, x: 0 },
      { cols: 1, rows: 1, y: 4, x: 1 },
      { cols: 1, rows: 1, y: 4, x: 2 },
      { cols: 1, rows: 1, y: 4, x: 3 },
      { cols: 1, rows: 1, y: 4, x: 4 },
      // { cols: 2, rows: 1, y: 3, x: 1 },
      // { cols: 2, rows: 1, y: 3, x: 2 },
      // { cols: 2, rows: 1, y: 3, x: 3 },
      // { cols: 2, rows: 1, y: 3, x: 4 },
      // { cols: 2, rows: 1, y: 3, x: 5 },
      // { cols: 2, rows: 1, y: 3, x: 6 },
      // { cols: 2, rows: 1, y: 3, x: 7 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem6x4() {
    this.options.maxCols = 4;
    this.options.maxRows = 6;

    // this.columnsChanged = true;
    // this.col = 8;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 },
      { cols: 1, rows: 1, y: 4, x: 0 },
      { cols: 1, rows: 1, y: 4, x: 1 },
      { cols: 1, rows: 1, y: 4, x: 2 },
      { cols: 1, rows: 1, y: 4, x: 3 },
      { cols: 1, rows: 1, y: 5, x: 0 },
      { cols: 1, rows: 1, y: 5, x: 1 },
      { cols: 1, rows: 1, y: 5, x: 2 },
      { cols: 1, rows: 1, y: 5, x: 3 },
      // { cols: 1, rows: 1, y: 4, x: 4 },
      // { cols: 2, rows: 1, y: 3, x: 1 },
      // { cols: 2, rows: 1, y: 3, x: 2 },
      // { cols: 2, rows: 1, y: 3, x: 3 },
      // { cols: 2, rows: 1, y: 3, x: 4 },
      // { cols: 2, rows: 1, y: 3, x: 5 },
      // { cols: 2, rows: 1, y: 3, x: 6 },
      // { cols: 2, rows: 1, y: 3, x: 7 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem6x6() {
    this.options.maxCols = 6;
    this.options.maxRows = 6;

    // this.columnsChanged = true;
    // this.col = 8;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 4 },
      { cols: 1, rows: 1, y: 0, x: 5 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 4 },
      { cols: 1, rows: 1, y: 1, x: 5 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 5 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 4 },
      { cols: 1, rows: 1, y: 3, x: 5 },
      { cols: 1, rows: 1, y: 4, x: 0 },
      { cols: 1, rows: 1, y: 4, x: 1 },
      { cols: 1, rows: 1, y: 4, x: 2 },
      { cols: 1, rows: 1, y: 4, x: 3 },
      { cols: 1, rows: 1, y: 4, x: 4 },
      { cols: 1, rows: 1, y: 4, x: 5 },
      { cols: 1, rows: 1, y: 5, x: 0 },
      { cols: 1, rows: 1, y: 5, x: 1 },
      { cols: 1, rows: 1, y: 5, x: 2 },
      { cols: 1, rows: 1, y: 5, x: 3 },
      { cols: 1, rows: 1, y: 5, x: 4 },
      { cols: 1, rows: 1, y: 5, x: 5 },
      // { cols: 2, rows: 1, y: 3, x: 1 },
      // { cols: 2, rows: 1, y: 3, x: 2 },
      // { cols: 2, rows: 1, y: 3, x: 3 },
      // { cols: 2, rows: 1, y: 3, x: 4 },
      // { cols: 2, rows: 1, y: 3, x: 5 },
      // { cols: 2, rows: 1, y: 3, x: 6 },
      // { cols: 2, rows: 1, y: 3, x: 7 }
    ];
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem6x8() {
    this.options.maxCols = 8;
    this.options.maxRows = 6;

    // this.columnsChanged = true;
    // this.col = 8;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 4 },
      { cols: 1, rows: 1, y: 0, x: 5 },
      { cols: 1, rows: 1, y: 0, x: 6 },
      { cols: 1, rows: 1, y: 0, x: 7 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 4 },
      { cols: 1, rows: 1, y: 1, x: 5 },
      { cols: 1, rows: 1, y: 1, x: 6 },
      { cols: 1, rows: 1, y: 1, x: 7 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 5 },
      { cols: 1, rows: 1, y: 2, x: 6 },
      { cols: 1, rows: 1, y: 2, x: 7 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 4 },
      { cols: 1, rows: 1, y: 3, x: 5 },
      { cols: 1, rows: 1, y: 3, x: 6 },
      { cols: 1, rows: 1, y: 3, x: 7 },
      { cols: 1, rows: 1, y: 4, x: 0 },
      { cols: 1, rows: 1, y: 4, x: 1 },
      { cols: 1, rows: 1, y: 4, x: 2 },
      { cols: 1, rows: 1, y: 4, x: 3 },
      { cols: 1, rows: 1, y: 4, x: 4 },
      { cols: 1, rows: 1, y: 4, x: 5 },
      { cols: 1, rows: 1, y: 4, x: 6 },
      { cols: 1, rows: 1, y: 4, x: 7 },
      { cols: 1, rows: 1, y: 5, x: 0 },
      { cols: 1, rows: 1, y: 5, x: 1 },
      { cols: 1, rows: 1, y: 5, x: 2 },
      { cols: 1, rows: 1, y: 5, x: 3 },
      { cols: 1, rows: 1, y: 5, x: 4 },
      { cols: 1, rows: 1, y: 5, x: 5 },
      { cols: 1, rows: 1, y: 5, x: 6 },
      { cols: 1, rows: 1, y: 5, x: 7 },
    ]
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  addItem6x9() {
    this.options.maxCols = 9;
    this.options.maxRows = 6;

    // this.columnsChanged = true;
    // this.col = 8;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0 },
      { cols: 1, rows: 1, y: 0, x: 1 },
      { cols: 1, rows: 1, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 3 },
      { cols: 1, rows: 1, y: 0, x: 4 },
      { cols: 1, rows: 1, y: 0, x: 5 },
      { cols: 1, rows: 1, y: 0, x: 6 },
      { cols: 1, rows: 1, y: 0, x: 7 },
      { cols: 1, rows: 1, y: 0, x: 8 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 1 },
      { cols: 1, rows: 1, y: 1, x: 2 },
      { cols: 1, rows: 1, y: 1, x: 3 },
      { cols: 1, rows: 1, y: 1, x: 4 },
      { cols: 1, rows: 1, y: 1, x: 5 },
      { cols: 1, rows: 1, y: 1, x: 6 },
      { cols: 1, rows: 1, y: 1, x: 7 },
      { cols: 1, rows: 1, y: 1, x: 8 },
      { cols: 1, rows: 1, y: 2, x: 0 },
      { cols: 1, rows: 1, y: 2, x: 1 },
      { cols: 1, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 3 },
      { cols: 1, rows: 1, y: 2, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 5 },
      { cols: 1, rows: 1, y: 2, x: 6 },
      { cols: 1, rows: 1, y: 2, x: 7 },
      { cols: 1, rows: 1, y: 2, x: 8 },
      { cols: 1, rows: 1, y: 3, x: 0 },
      { cols: 1, rows: 1, y: 3, x: 1 },
      { cols: 1, rows: 1, y: 3, x: 2 },
      { cols: 1, rows: 1, y: 3, x: 3 },
      { cols: 1, rows: 1, y: 3, x: 4 },
      { cols: 1, rows: 1, y: 3, x: 5 },
      { cols: 1, rows: 1, y: 3, x: 6 },
      { cols: 1, rows: 1, y: 3, x: 7 },
      { cols: 1, rows: 1, y: 3, x: 8 },
      { cols: 1, rows: 1, y: 4, x: 0 },
      { cols: 1, rows: 1, y: 4, x: 1 },
      { cols: 1, rows: 1, y: 4, x: 2 },
      { cols: 1, rows: 1, y: 4, x: 3 },
      { cols: 1, rows: 1, y: 4, x: 4 },
      { cols: 1, rows: 1, y: 4, x: 5 },
      { cols: 1, rows: 1, y: 4, x: 6 },
      { cols: 1, rows: 1, y: 4, x: 7 },
      { cols: 1, rows: 1, y: 4, x: 8 },
      { cols: 1, rows: 1, y: 5, x: 0 },
      { cols: 1, rows: 1, y: 5, x: 1 },
      { cols: 1, rows: 1, y: 5, x: 2 },
      { cols: 1, rows: 1, y: 5, x: 3 },
      { cols: 1, rows: 1, y: 5, x: 4 },
      { cols: 1, rows: 1, y: 5, x: 5 },
      { cols: 1, rows: 1, y: 5, x: 6 },
      { cols: 1, rows: 1, y: 5, x: 7 },
      { cols: 1, rows: 1, y: 5, x: 8 },
    ]
    if (this.options.api) { this.options.api.optionsChanged(); }
  }
  onDataChange(event) {
    // eslint-disable-next-line no-debugger
    //  debugger;
    this.rb_value = event;

    console.log(this.rb_value);
    let option = this.rb_value + '';
    switch (option) {
      case '1':
        {
          this.styles = [
            { value: 'mid_1_4', viewValue: 'Middle' },
            { value: 'left_1_4', viewValue: 'Left' },
            { value: 'right_1_4', viewValue: 'Right' },
          ];
          break;
        }
      case '2':
        {
          this.styles = [
            { value: 'botleft_1_5', viewValue: 'Bottom-Left' },
            { value: 'botright_1_5', viewValue: 'Bottom-Right' },
            { value: 'topleft_1_5', viewValue: 'Top-Left' },
            { value: 'topright_1_5', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '3':
        {
          this.styles = [
            { value: 'bot_left_conner', viewValue: 'Bottom-Left-Conner' },
            { value: 'bot_right_conner', viewValue: 'Bottom-Right-Conner' },
            { value: 'top_left_conner', viewValue: 'Top-Left-Conner' },
            { value: 'top_right_conner', viewValue: 'Top-Right-Conner' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '4':
        {
          this.styles = [
            { value: 'bot_1_8', viewValue: 'Bottom' },
            //   { value: 'bot_right', viewValue: 'Bottom-Right' },
            { value: 'top_1_8', viewValue: 'Top' },
            //    { value: 'top_right', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '5':
        {
          this.styles = [
            { value: 'bottom_left_1_12', viewValue: 'Bottom-Left' },
            { value: 'bottom_right_1_12', viewValue: 'Bottom-Right' },
            { value: 'center_1_12', viewValue: 'Center' },
            { value: 'top_left_1_12', viewValue: 'Top-Left' },
            { value: 'top_right_1_12', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '6':
        {
          this.styles = [
            { value: 'Top_Left_1_15', viewValue: 'Top-Left' },
            { value: 'Top_Right_1_15', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '7':
        {
          this.styles = [
            //  { value: '1_screen', viewValue: '1_colums_screen' },
            { value: '2_Screens_Col', viewValue: '2_colums_screen' },
            { value: '3_Screens_Col', viewValue: '3_colums_screen' },
            { value: '4_Screens_Col', viewValue: '4_colums_screen' },
            { value: '5_Screens_Col', viewValue: '5_colums_screen' },
            { value: '6_Screens_Col', viewValue: '6_colums_screen' },
            { value: '7_Screens_Col', viewValue: '7_colums_screen' },
            //   { value: '8_screen', viewValue: '8_colums_screen' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '8':
        {
          this.styles = [
            //  { value: '1_screen', viewValue: '1_colums_screen' },
            { value: '2_Screen_Row', viewValue: '2_rows_screen' },
            { value: '3_Screen_Row', viewValue: '3_rows_screen' },
            { value: '4_Screen_Row', viewValue: '4_rows_screen' },
            { value: '5_Screen_Row', viewValue: '5_rows_screen' },
            { value: '6_Screen_Row', viewValue: '6_rows_screen' },
            { value: '7_Screen_Row', viewValue: '7_rows_screen' },
            { value: '8_Screen_Row', viewValue: '8_rows_screen' },
            { value: '9_Screen_Row', viewValue: '9_rows_screen' },
            { value: '10_Screen_Row', viewValue: '10_rows_screen' },

          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '9':
        {
          this.styles = [
            { value: 'Bottom_2_8', viewValue: 'Bottom-2-8' },
            { value: 'Left_2_8', viewValue: 'Left-2-8' },
            { value: 'Right_2_8', viewValue: 'Right-2-8' },
            { value: 'Top_2_8', viewValue: 'Top-2-8' },
            //  { value: 'top_right', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
    }
    //  console.log(this.styles)
    if (this.options.api) { this.options.api.optionsChanged(); }

  }
  onSelectChange(event) {
    //  console.log(event.value);
    // this.dashboard = [];
    console.log(event);
    switch (event) {
      case 'mid_1_4':
        {
          console.log(event);
          this.options.maxCols = 4;
          this.options.maxRows = 2;

          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 2, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 2 }
          ];
          //   console.log(this.dashboard);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'left_1_4':
        {
          //    console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 2;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 2, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 }
          ];
          // console.log(this.dashboard);
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'right_1_4':
        {
          //  console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 2;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 2, rows: 2, y: 0, x: 2 }
          ];
          // console.log(this.dashboard);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'botleft_1_5':
        {
          //  console.log(event.value);
          this.options.maxCols = 3;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 2, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 2 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'botright_1_5':
        {
          //console.log(event.value);
          this.options.maxCols = 3;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 2, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 0 },
          ];
          //    console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'topleft_1_5':
        {
          //  console.log(event.value);
          this.options.maxCols = 3;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 2, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 4 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 4 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'topright_1_5':
        {
          // console.log(event.value);
          this.options.maxCols = 3;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 2, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 2 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bot_left_conner':
        {
          // console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 3, rows: 3, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bot_right_conner':
        {
          //console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 3, rows: 3, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 0 },

          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_left_conner':
        {
          // console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 3, rows: 3, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },

          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_right_conner':
        {
          // console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 3, rows: 3, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },

          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bot_1_8':
        {
          //  console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 6;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 4, rows: 4, y: 2, x: 0 },
          ];
          //console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_1_8':
        {
          //   console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 6;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 4, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 4, x: 0 },
            { cols: 1, rows: 1, y: 4, x: 1 },
            { cols: 1, rows: 1, y: 4, x: 2 },
            { cols: 1, rows: 1, y: 4, x: 3 },
            { cols: 1, rows: 1, y: 5, x: 0 },
            { cols: 1, rows: 1, y: 5, x: 1 },
            { cols: 1, rows: 1, y: 5, x: 2 },
            { cols: 1, rows: 1, y: 5, x: 3 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bottom_left_1_12':
        {
          //  console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 2, rows: 2, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bottom_right_1_12':
        {
          //   console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 2, rows: 2, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'center_1_12':
        {
          // console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 2, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_left_1_12':
        {
          console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 2, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_right_1_12':
        {
          //console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 2, rows: 2, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Top_Left_1_15':
        {
          // console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 3, rows: 3, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
            { cols: 1, rows: 1, y: 0, x: 5 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 4 },
            { cols: 1, rows: 1, y: 1, x: 5 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 2, x: 4 },
            { cols: 1, rows: 1, y: 2, x: 5 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 4 },
            { cols: 1, rows: 1, y: 3, x: 5 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Top_Right_1_15':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 3, rows: 3, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 4 },
            { cols: 1, rows: 1, y: 3, x: 5 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '2_Screens_Col':
        {
          // console.log(event.value);
          this.options.maxCols = 1;
          this.options.maxRows = 2;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '3_Screens_Col':
        {
          //  console.log(event.value);
          this.options.maxCols = 1;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
          ];
          //    console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '4_Screens_Col':
        {
          // console.log(event.value);
          this.options.maxCols = 1;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '5_Screens_Col':
        {
          //    console.log(event.value);
          this.options.maxCols = 1;
          this.options.maxRows = 5;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 4, x: 0 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '6_Screens_Col':
        {
          // console.log(event.value);
          this.options.maxCols = 1;
          this.options.maxRows = 6;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 4, x: 0 },
            { cols: 1, rows: 1, y: 5, x: 0 },
          ];
          // console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '7_Screens_Col':
        {
          // console.log(event.value);
          this.options.maxCols = 1;
          this.options.maxRows = 7;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 4, x: 0 },
            { cols: 1, rows: 1, y: 5, x: 0 },
            { cols: 1, rows: 1, y: 6, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '2_Screen_Row':
        {
          //   console.log(event.value);
          this.options.maxCols = 2;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '3_Screen_Row':
        {
          //    console.log(event.value);
          this.options.maxCols = 3;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
          ];
          //    console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '4_Screen_Row':
        {
          //  console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '5_Screen_Row':
        {
          //  console.log(event.value);
          this.options.maxCols = 5;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '6_Screen_Row':
        {
          // console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
            { cols: 1, rows: 1, y: 0, x: 5 },

          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '7_Screen_Row':
        {
          // console.log(event.value);
          this.options.maxCols = 7;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
            { cols: 1, rows: 1, y: 0, x: 5 },
            { cols: 1, rows: 1, y: 0, x: 6 },
          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '8_Screen_Row':
        {
          //    console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
            { cols: 1, rows: 1, y: 0, x: 5 },
            { cols: 1, rows: 1, y: 0, x: 6 },
            { cols: 1, rows: 1, y: 0, x: 7 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '9_Screen_Row':
        {
          //  console.log(event.value);
          this.options.maxCols = 9;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
            { cols: 1, rows: 1, y: 0, x: 5 },
            { cols: 1, rows: 1, y: 0, x: 6 },
            { cols: 1, rows: 1, y: 0, x: 7 },
            { cols: 1, rows: 1, y: 0, x: 8 },

          ];
          //  console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '10_Screen_Row':
        {
          console.log(event.value);
          this.options.maxCols = 10;
          this.options.maxRows = 1;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 0, x: 4 },
            //    { cols: 1, rows: 1, y: 0, x: 5 },
            { cols: 1, rows: 1, y: 0, x: 5 },
            { cols: 1, rows: 1, y: 0, x: 6 },
            { cols: 1, rows: 1, y: 0, x: 7 },
            { cols: 1, rows: 1, y: 0, x: 8 },
            { cols: 1, rows: 1, y: 0, x: 9 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Bottom_2_8':
        {
          //   console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 2, rows: 2, y: 2, x: 0 },
            { cols: 2, rows: 2, y: 2, x: 2 },

          ];
          //       console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Left_2_8':
        {
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          this.dashboard = [
            { cols: 2, rows: 2, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 0, x: 3 },
            { cols: 1, rows: 1, y: 1, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 3 },
            { cols: 2, rows: 2, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          //          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Right_2_8':
        {
          // console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 1, y: 0, x: 0 },
            { cols: 1, rows: 1, y: 0, x: 1 },
            { cols: 2, rows: 2, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 1, x: 0 },
            { cols: 1, rows: 1, y: 1, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 2, rows: 2, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
          ];
          //   console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Top_2_8':
        {
          //  console.log(event.value);
          this.options.maxCols = 4;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 2, y: 0, x: 0 },
            { cols: 2, rows: 2, y: 0, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 0 },
            { cols: 1, rows: 1, y: 2, x: 1 },
            { cols: 1, rows: 1, y: 2, x: 2 },
            { cols: 1, rows: 1, y: 2, x: 3 },
            { cols: 1, rows: 1, y: 3, x: 0 },
            { cols: 1, rows: 1, y: 3, x: 1 },
            //   { cols: 4, rows: 2, y: 2, x: 4 },
            { cols: 1, rows: 1, y: 3, x: 2 },
            { cols: 1, rows: 1, y: 3, x: 3 },
          ];
          //    console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'chon':
        {
          alert("Lỗi");
          break;
        }
    }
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
