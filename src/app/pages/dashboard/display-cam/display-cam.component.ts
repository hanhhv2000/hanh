import { Component, OnInit } from '@angular/core';
import { CompactType, DisplayGrid, GridsterConfig, GridsterItem, GridsterItemComponentInterface, GridType } from 'angular-gridster2';
import { Alert } from 'selenium-webdriver';
import '@cds/core/icon/register.js';
import { ClarityIcons, userIcon } from '@cds/core/icon';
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
export class DisplayCamComponent implements OnInit {
  // options: GridsterConfig;
  dashboard: Array<GridsterItem> = [];
  // playerConfig: any = [];
  default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  //   {value: 'steak-0', viewValue: 'Steak'},
  //   {value: 'pizza-1', viewValue: 'Pizza'},
  //   {value: 'tacos-2', viewValue: 'Tacos'},
  // ];
  constructor() { }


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
    // compactType: CompactType.None,
    // itemChangeCallback: AppComponent.itemChange,
    // itemResizeCallback: AppComponent.itemResize,
  };

  ngOnInit(): void {
    this.styles = [
      { value: 'mid', viewValue: 'Middle' },
      { value: 'left', viewValue: 'Left' },
      { value: 'right', viewValue: 'Right' },
    ];
    this.options.maxCols = 4;
    this.options.maxRows = 4;
    this.dashboard = [
      { cols: 2, rows: 1, y: 0, x: 0 },
      { cols: 2, rows: 2, y: 0, x: 2 },
      { cols: 1, rows: 1, y: 0, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 5 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 1, rows: 1, y: 1, x: 0 },
      { cols: 2, rows: 2, y: 3, x: 5 },
      { cols: 2, rows: 2, y: 2, x: 0 },
      { cols: 2, rows: 1, y: 2, x: 2 },
      { cols: 1, rows: 1, y: 2, x: 4 },
      { cols: 1, rows: 1, y: 2, x: 6 }
    ];
    var contentWindow: HTMLElement = document.querySelector("gridster"); //container of the grid
    this.col = Math.ceil(contentWindow.offsetWidth / 4);
    this.row = Math.ceil(contentWindow.offsetHeight / 4);
    console.log('width :' + contentWindow.offsetWidth + ', col:' + this.col + ',row:' + this.row);
    if (this.options.api && this.options.api.optionsChanged) {
      this.options.api.optionsChanged();
    }
    // if (this.rb_value === 1) {
    // this.styles = [

    // ];
    // this.selectedStyle = this.styles[0].value;
    // }
  }

  playerConfig = [
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
      videoID: 'canvas0',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
      videoID: 'canvas1',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
      videoID: 'canvas2',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.62:80/streams/62384ff77207160013116a58/stream/62384ff77207160013116a58.m3u8',
      videoID: 'canvas3',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
      videoID: 'canvas4',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
      videoID: 'canvas5',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
      videoID: 'canvas6',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
      videoID: 'canvas7',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
      videoID: 'canvas8',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
      videoID: 'canvas9',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
      videoID: 'canvas10',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
      videoID: 'canvas11',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
      videoID: 'canvas12',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
      videoID: 'canvas13',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
      videoID: 'canvas14',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
      videoID: 'canvas15',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
      videoID: 'canvas16',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:12345q@z@ngabatanlap.cameraddns.net:1024/Streaming/Channels/01',
      videoID: 'canvas17',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    }
  ];
  changedOptions() {
    if (this.options.api && this.options.api.optionsChanged) {
      this.options.api.optionsChanged();
    }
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
    console.log(this.playerConfig);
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
    this.rb_value = event.value;
    if (this.options.api) { this.options.api.optionsChanged(); }
    console.log(this.rb_value);
    let option = this.rb_value + '';
    switch (option) {
      case '1':
        {
          this.styles = [
            { value: 'mid', viewValue: 'Middle' },
            { value: 'left', viewValue: 'Left' },
            { value: 'right', viewValue: 'Right' },
          ];
          break;
        }
      case '2':
        {
          this.styles = [
            { value: 'botleft', viewValue: 'Bottom-Left' },
            { value: 'botright', viewValue: 'Bottom-Right' },
            { value: 'topleft', viewValue: 'Top-Left' },
            { value: 'topright', viewValue: 'Top-Right' },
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
            { value: 'bottom_left', viewValue: 'Bottom-Left' },
            { value: 'bottom_right', viewValue: 'Bottom-Right' },
            { value: 'center', viewValue: 'Center' },
            { value: 'top_left', viewValue: 'Top-Left' },
            { value: 'top_right', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '6':
        {
          this.styles = [
            { value: 'Top_Left', viewValue: 'Top-Left' },
            { value: 'Top_Right', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '7':
        {
          this.styles = [
            //  { value: '1_screen', viewValue: '1_colums_screen' },
            { value: '2_screen_col', viewValue: '2_colums_screen' },
            { value: '3_screen_col', viewValue: '3_colums_screen' },
            { value: '4_screen_col', viewValue: '4_colums_screen' },
            { value: '5_screen_col', viewValue: '5_colums_screen' },
            { value: '6_screen_col', viewValue: '6_colums_screen' },
            { value: '7_screen_col', viewValue: '7_colums_screen' },
            //   { value: '8_screen', viewValue: '8_colums_screen' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '8':
        {
          this.styles = [
            //  { value: '1_screen', viewValue: '1_colums_screen' },
            { value: '2_screen_row', viewValue: '2_rows_screen' },
            { value: '3_screen_row', viewValue: '3_rows_screen' },
            { value: '4_screen_row', viewValue: '4_rows_screen' },
            { value: '5_screen_row', viewValue: '5_rows_screen' },
            { value: '6_screen_row', viewValue: '6_rows_screen' },
            { value: '7_screen_row', viewValue: '7_rows_screen' },
            { value: '8_screen_row', viewValue: '8_rows_screen' },
            { value: '9_screen_row', viewValue: '9_rows_screen' },
            { value: '10_screen_row', viewValue: '10_rows_screen' },

          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
      case '9':
        {
          this.styles = [
            { value: 'Bottom', viewValue: 'Bottom-2-8' },
            { value: 'Left', viewValue: 'Left-2-8' },
            { value: 'Right', viewValue: 'Right-2-8' },
            { value: 'Top', viewValue: 'Top-2-8' },
            //  { value: 'top_right', viewValue: 'Top-Right' },
          ];
          this.selectedStyle = this.styles[0].value;
          break;
        }
    }
    console.log(this.styles)

  }
  onSelectChange(event) {
    //  console.log(event.value);
    this.dashboard = [];
    switch (event.value) {
      case 'mid':
        {
          console.log(event.value);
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
      case 'left':
        {
          console.log(event.value);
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
      case 'right':
        {
          console.log(event.value);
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
          // if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'botleft':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 4, rows: 2, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 4 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'botright':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 4, rows: 2, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'topleft':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 4, rows: 2, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 4 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'topright':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 4, rows: 2, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 4 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bot_left_conner':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 6, rows: 3, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bot_right_conner':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 6, rows: 3, y: 1, x: 2 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_left_conner':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 3, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },

          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bot_1_8':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 8;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 8, rows: 6, y: 2, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_1_8':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 8;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 8, rows: 6, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 6, x: 0 },
            { cols: 2, rows: 1, y: 6, x: 2 },
            { cols: 2, rows: 1, y: 6, x: 4 },
            { cols: 2, rows: 1, y: 6, x: 6 },
            { cols: 2, rows: 1, y: 7, x: 0 },
            { cols: 2, rows: 1, y: 7, x: 2 },
            { cols: 2, rows: 1, y: 7, x: 4 },
            { cols: 2, rows: 1, y: 7, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bottom_left':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 4, rows: 2, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'bottom_right':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 6 },

            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 4, rows: 2, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'center':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 4, rows: 2, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_left':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 4, rows: 2, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'top_right':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 4, rows: 2, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Top_Left':
        {
          console.log(event.value);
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
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Top_Right':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 8;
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
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '2_screen_col':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 2, y: 0, x: 0 },
            { cols: 6, rows: 2, y: 2, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '3_screen_col':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 3;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 1, y: 0, x: 0 },
            { cols: 6, rows: 1, y: 1, x: 0 },
            { cols: 6, rows: 1, y: 2, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '4_screen_col':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 1, y: 0, x: 0 },
            { cols: 6, rows: 1, y: 1, x: 0 },
            { cols: 6, rows: 1, y: 2, x: 0 },
            { cols: 6, rows: 1, y: 3, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '5_screen_col':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 5;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 1, y: 0, x: 0 },
            { cols: 6, rows: 1, y: 1, x: 0 },
            { cols: 6, rows: 1, y: 2, x: 0 },
            { cols: 6, rows: 1, y: 3, x: 0 },
            { cols: 6, rows: 1, y: 4, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '6_screen_col':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 6;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 1, y: 0, x: 0 },
            { cols: 6, rows: 1, y: 1, x: 0 },
            { cols: 6, rows: 1, y: 2, x: 0 },
            { cols: 6, rows: 1, y: 3, x: 0 },
            { cols: 6, rows: 1, y: 4, x: 0 },
            { cols: 6, rows: 1, y: 5, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '7_screen_col':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 7;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 6, rows: 1, y: 0, x: 0 },
            { cols: 6, rows: 1, y: 1, x: 0 },
            { cols: 6, rows: 1, y: 2, x: 0 },
            { cols: 6, rows: 1, y: 3, x: 0 },
            { cols: 6, rows: 1, y: 4, x: 0 },
            { cols: 6, rows: 1, y: 5, x: 0 },
            { cols: 6, rows: 1, y: 6, x: 0 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '2_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 3, rows: 4, y: 0, x: 0 },
            { cols: 3, rows: 4, y: 0, x: 3 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '3_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 4, y: 0, x: 0 },
            { cols: 2, rows: 4, y: 0, x: 2 },
            { cols: 2, rows: 4, y: 0, x: 4 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '4_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 4, y: 0, x: 0 },
            { cols: 2, rows: 4, y: 0, x: 2 },
            { cols: 2, rows: 4, y: 0, x: 4 },
            { cols: 2, rows: 4, y: 0, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '5_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 5;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '6_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 6;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },

          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '7_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 7;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '8_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '9_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 9;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },

          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case '10_screen_row':
        {
          console.log(event.value);
          this.options.maxCols = 10;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 1, rows: 4, y: 0, x: 0 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
            { cols: 1, rows: 4, y: 0, x: 1 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Bottom':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 4, rows: 2, y: 2, x: 0 },
            { cols: 4, rows: 2, y: 2, x: 4 },

          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Left':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 4, rows: 2, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 0, x: 6 },
            { cols: 2, rows: 1, y: 1, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 6 },
            { cols: 4, rows: 2, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },

            // { cols: 4, rows: 2, y: 2, x: 0 },

          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Right':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [

            { cols: 2, rows: 1, y: 0, x: 0 },
            { cols: 2, rows: 1, y: 0, x: 2 },
            { cols: 4, rows: 2, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 1, x: 0 },
            { cols: 2, rows: 1, y: 1, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 4, rows: 2, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
          if (this.options.api) { this.options.api.optionsChanged(); }
          break;
        }
      case 'Top':
        {
          console.log(event.value);
          this.options.maxCols = 8;
          this.options.maxRows = 4;
          //  if (this.options.api) { this.options.api.optionsChanged(); }
          this.dashboard = [
            { cols: 4, rows: 2, y: 0, x: 0 },
            { cols: 4, rows: 2, y: 0, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 0 },
            { cols: 2, rows: 1, y: 2, x: 2 },
            { cols: 2, rows: 1, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 2, x: 6 },
            { cols: 2, rows: 1, y: 3, x: 0 },
            { cols: 2, rows: 1, y: 3, x: 2 },
            //   { cols: 4, rows: 2, y: 2, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 4 },
            { cols: 2, rows: 1, y: 3, x: 6 },
          ];
          console.log(this.options.maxCols + ',' + this.options.maxRows);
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

}
