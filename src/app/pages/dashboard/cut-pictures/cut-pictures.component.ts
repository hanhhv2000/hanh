import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { ShareDataService } from '../../share-data.service';
import { Subscription } from 'rxjs';
import { ApiService } from 'src/app/services/api.service';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import { ActivatedRoute } from '@angular/router';
import { IvmsplayerVideoJSComponent } from 'src/app/utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';
import { IvmsplayerComponent } from 'src/app/utilities/ivmsplayer/ivmsplayer.component';
import { SubviewComponent } from 'src/app/utilities/subview/subview.component';
import { AppConfigService } from 'src/app/services/app-config.service';
//import { share_layoutConfigCam } from '../../share-data';

@Component({
  selector: 'app-cut-pictures',
  templateUrl: './cut-pictures.component.html',
  styleUrls: ['./cut-pictures.component.css']
})
export class CutPicturesComponent implements OnInit {
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren(IvmsplayerComponent) listOfPlayers: QueryList<IvmsplayerComponent>;
  @ViewChildren(SubviewComponent) listOfSubView: QueryList<SubviewComponent>;
  dashboard: Array<GridsterItem>;
  subscription: Subscription;
  dashboardList: any = [];
  cam: any = [];
  col: number = 3;
  row: number = 3;
  box: any;
  playerConfig: any = [];
  dataPlayer: any = [];
  model: any = [];
  statusModel: any = [];
  statusLuong: any = [];
  // statusLuongPhu: any = [];
  luong: any = [];
  hls: any;
  rtsp: any;
  mjpeg: any;
  modeHLS: any = [];
  cameraArr: any = [];
  opt: any = [];
  dichvu: string;
  modeluong: string;
  option: any = [];
  dataCamera: any = [];
  recVideo: any = [];
  arrSub: any = [];
  indexArr: number;
  maxList: any = [];

  options: GridsterConfig = {
    gridType: GridType.Fit,
    margin: 2,
    setGridSize: true,
    enableEmptyCellDrop: true,
    dropOverItems: false,
    enableEmptyCellClick: true,
    useTransformPositioning: true,
    displayGrid: 'always',
    disableScrollHorizontal: true,
    disableScrollVertical: true,
    resizable: {
      enabled: false
    },
    draggable: {
      enabled: false,
    },
    swap: true,
    pushItems: true,
    maxCols: this.col,
    maxRows: this.row,
    // compactType: 'none'
  };

  checkIfPlayerDisplayed = false;
  constructor(private ser: ShareDataService, private api: ApiService, private route: ActivatedRoute, private appConfig: AppConfigService,) { }

  ngOnInit(): void {
    this.refreshLayout();

  }
  public async refreshLayout() {
    this.dashboardList = [];
    try {
      const res = await this.api.getAllMeta();
      if (res.code == 1 && res.data.length > 0) {
        this.dashboardList = JSON.parse(res.data[0].metaValue);
        this.dashboardList = this.dashboardList.filter(d => d.Style === 'botleft_1_5')[0].Detail;
        //   console.log(this.dashboardList);
        this.GridDefault(this.dashboardList);
      }
    }
    catch (err) {
      this.ser.showError('Lỗi load data: ' + err);
    }
  }
  receiveCamera() {
    this.subscription = this.ser.subscribe('sendCamDoubleClick', msg => {
      this.dataCamera = JSON.parse(msg);
      const t = this.selectedService(this.dataCamera)
      if (this.dataCamera !== '') {
        this.checkIfPlayerDisplayed = false;
        this.rmClick(this.indexArr);
        setTimeout(() => {
          this.addCameraId(this.playerConfig, this.dataCamera, t.e);
        }, 200);
      }
    });
  }
  receiveRecVideo() {
    this.subscription = this.ser.subscribe('recVideo', msg => {
      let d = msg;
      if (msg) {
        this.refreshBtnSub(d.id, d.idx);
      }
    });
  }
  resetZoom() {
    this.listOfSubView.forEach(p => {
      // if (p.config['index'] == d.idx)
      setTimeout(() => {
        p.resetZoom();
        // p.resetZoom();
        // console.log('sub', p);
      }, 100);

    })
  }
  GridDefault(lst: any) {
    this.playerConfig = [];
    let cols = lst.maxCols ? lst.maxCols : lst.cols;
    let rows = lst.maxRows ? lst.maxRows : lst.rows;
    this.options.maxCols = cols;
    this.options.maxRows = rows;
    this.dashboard = Array.from(lst.dashboard);
    // console.log(this.dashboard)

    for (let i = 0; i < this.dashboard.length; i++) {
      if (!('id' in this.dashboard[i]))
        this.dashboard[i].id = i;
    }
    this.playerConfig = Array(lst.dashboard.length).fill('');
    this.model = Array(this.dashboard.length).fill('');
    this.dataPlayer = Array(this.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.luong = Array(this.dashboard.length).fill('');
    this.opt = Array(this.dashboard.length).fill('');
    this.statusLuong = Array(this.dashboard.length).fill('');
    // }
    this.changedOptions();
    this.ser.transferData('Live', true);
    // console.log(this.playerConfig);
    // this.addCameraId(this.playerConfig, this.dataCamera);
    setTimeout(() => {
      this.refresh_size();
    }, 200);
  }
  GridData() {

  }
  refresh_size() {
    //  console.log(this.options.api);
    if (this.options.api) {
      this.options.api.resize();
    }
    // this.changedOptions();
  }
  addCameraId(playerConfig, dataCamera, dv) {
    //console.log(playerConfig)
    if (playerConfig.length > 0) {
      let j = this.indexArr;
      // this.indexArr = j;
      // this.luong[j] = dataCamera.subChannel ? true : false;
      // this.statusLuong[j] = this.luong[j] == true ? 'phu' : 'chinh';
      //   //   console.log('value', data);
      this.dataPlayer[j] = this.dataCamera;
      let resultCheck = dv.dichvu;// this.checkLiveLink(dataCamera);
      this.option[j] = resultCheck;
      this.statusModel[j] = resultCheck;
      if (resultCheck == 'hls')
        this.modeHLS[j] = this.checkMode('hls', dataCamera, dv);
      else
        this.modeHLS[j] = resultCheck;
      //  console.log(this.modeHLS);
      this.addItemAll(dataCamera, this.option[j], j, dv);
    }
  }
  isMode(m: any, index) {
    // console.log(m)
    if (m === 'hls') {
      if (this.modeHLS[index] === 'H264')
        return true;
      else
        return false;
    } else
      return false;
  }
  changedOptions() {
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  checkLiveLink(item: any) {
    // if (item.subChannel) {
    if (item.subChannel)
      return 'hls';
    else if (item.output.hls.enable == 1) {
      return 'hls';
    } else if (item.output.mjpeg.enable == 1)
      return 'mjpeg';
    else if (item.output.rtsp.enable == 1)
      return 'rtsp';
    else if (item.output.ws.enable == 1)
      return 'ws';
    else {
      // this.toast.info('Camera chưa kích hoạt!');
      return 'not';
    }
  }
  refreshBtnSub(cameraId, index): void {
    //  let t = cameraId + '-player-container';
    //  console.log('abcdef')
    let tam, tam1: any;
    let idx = index < this.indexArr ? index : index + 1;
    setTimeout(() => {
      tam = this.box.getElementsByTagName('gridster-item')[idx];
      let tam2 = tam.getElementsByTagName('div')[0];
      if (tam2.offsetHeight < tam.offsetHeight)
        tam2.setAttribute('style', 'height:' + tam.offsetHeight);
      console.log(tam2.offsetHeight);
      tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      //   tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      //  console.log(cameraId, index);
      //  console.log(tam.offsetHeight, idx);
      if (tam.offsetHeight <= 105) {
        tam1[0].setAttribute('style', 'height:60%; width:20px; top:30%');
        //   tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
      } else if (tam.offsetHeight < 212 && tam.offsetHeight >= 105) {
        tam1[0].setAttribute('style', 'height:35%; width:22px; top:20%');
        //  tam2[0].setAttribute('style', 'top: 18%; font-size: 0.9em;');
      } else if (tam.offsetHeight < 320 && tam.offsetHeight >= 212) {
        tam1[0].setAttribute('style', 'height:30%; width:22px; top:15%');
        //   tam2[0].setAttribute('style', 'top: 12%; font-size: 1em;');
      } else if (tam.offsetHeight < 430 && tam.offsetHeight >= 320) {
        tam1[0].setAttribute('style', 'height:18%; width:25px; top: 15% ');
        // tam2[0].setAttribute('style', 'top: 8%;');
      } else if (tam.offsetHeight < 641 && tam.offsetHeight >= 430) {
        tam1[0].setAttribute('style', 'height:15%; width:25px; top:10%');
        // tam2[0].setAttribute('style', 'top:6%');
      } else if (tam.offsetHeight < 650 && tam.offsetHeight >= 641) {
        tam1[0].setAttribute('style', 'height:10%; width:25px; top:10%');
        //  tam2[0].setAttribute('style', 'top:6%');
      }
      else if (tam.offsetHeight >= 650) {
        tam1[0].setAttribute('style', 'height:9%; width:25px; top:9%');
        //  tam2[0].setAttribute('style', 'top:5%;');
      }
    }, 400);
  }
  refreshBtnResize(cameraId): void {
    let t = cameraId + '-player-container';
    let tam, tam1, tam2: any;
    setTimeout(() => {
      tam = this.box.getElementsByClassName(t)[0];
      tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      // console.log(tam2);
      // console.log(tam1, tam.offsetHeight);
      if (tam.offsetHeight <= 105) {
        tam1[0].setAttribute('style', 'height:60%; width:20px; top:30%');
        tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
      } else if (tam.offsetHeight < 212 && tam.offsetHeight >= 105) {
        tam1[0].setAttribute('style', 'height:50%; width:20px; top:30%');
        tam2[0].setAttribute('style', 'top: 18%; font-size: 0.9em;');
      } else if (tam.offsetHeight < 320 && tam.offsetHeight >= 212) {
        tam1[0].setAttribute('style', 'height:35%; width:25px; top:20%');
        tam2[0].setAttribute('style', 'top: 12%; font-size: 1em;');
      } else if (tam.offsetHeight < 430 && tam.offsetHeight >= 320) {
        tam1[0].setAttribute('style', 'height:18%; width:25px; top: 15% ');
        tam2[0].setAttribute('style', 'top: 8%;');
      } else if (tam.offsetHeight < 641 && tam.offsetHeight >= 430) {
        tam1[0].setAttribute('style', 'height:15%; width:25px; top:10%');
        tam2[0].setAttribute('style', 'top:6%');
      } else if (tam.offsetHeight < 650 && tam.offsetHeight >= 641) {
        tam1[0].setAttribute('style', 'height:10%; width:25px; top:10%');
        tam2[0].setAttribute('style', 'top:6%');
      }
      else if (tam.offsetHeight >= 650) {
        tam1[0].setAttribute('style', 'height:9%; width:25px; top:9%');
        tam2[0].setAttribute('style', 'top:5%;');
      }
    }, 500);
  }
  ngOnDestroy() {
    try {
      if (this.subscription) {
        this.subscription.unsubscribe();
      }
      // this.ccid.socketEventWithFilter.unsubscribe();
    } catch (error) {

    }

  }
  allow_Drop(ev) {
    ev.preventDefault();
    // console.log(idx)
  }
  drop(ev, target) {
    ev.preventDefault();
    var item = JSON.parse(ev.dataTransfer.getData("item"));
    const s = this.selectedService(item);
    //console.log(item.run_status);
    // let resultCheck = this.checkLiveLink(item);
    if (item.run_status == 2) {
      this.addCameraId(this.playerConfig, item, s.e);
    } else {
      this.ser.showInfo('Camera chưa kích hoạt!');
      // setTimeout(() => {
      //   this.refreshBtnResize(item.cameraId);
      // }, 400);
    }
    // }
  }
  selectedService(s: any) {
    let a: number;
    let b: number;
    let c: string;
    let e: any;
    s.input.forEach((d, idx) => {
      a = d.service.findIndex(s => s.selected === true && s.locked == false);

      if (a > -1) {
        b = idx;
        c = d.service[idx].dichvu;
        e = d.service.filter(s => s.selected === true && s.locked == false);
      }
    })
    return { a: a, b: b, c: c, e: e[0] };
  }
  ngAfterViewInit() {
    this.ser.transferData('playersStatus', '');
    this.receiveCamera();
    this.receiveRecVideo();
    this.gridSelect();
    // this.ser.transferData('Live', true);
    // console.log(this.dataCamera);
    this.box = this.grdCam.first.nativeElement;
    setTimeout(() => {
      this.mainLayout();
    }, 200);

  }
  mainLayout() {
    this.maxList = [];
    let max;
    setTimeout(() => {
      let tam = this.box.getElementsByTagName('gridster-item');
      for (let i = 0; i < tam.length; ++i) {
        // console.log('Item thứ ' + i + ' là :' + tam[i].offsetHeight + ',' + tam[i].offsetWidth);
        this.maxList.push(tam[i].offsetHeight);
      }
    }, 500);
    setTimeout(() => {
      max = Math.max(...this.maxList);
      this.indexArr = this.maxList.indexOf(max);
    }, 500);
  }

  gridSelect() {
    this.subscription = this.ser.subscribe('Layout', msg => {
      //  console.log(msg);
      this.onClearPreset();
      this.GridDefault(msg);
      this.mainLayout();
    })
  }
  onClearPreset() {
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.dashboard = [];
    this.playerConfig = [];
    this.changedOptions();
    // console.log(this.ccid.listOfCurrentCCID, this.ccid.queueOfRestartingCCID);
  }

  addItemAll(item, d, index, dv: any) {
    console.log(dv);
    this.option[index] = d;
    this.statusModel[index] = d;
    if (d === 'hls')
      this.modeHLS[index] = this.checkMode('hls', item, dv);
    else
      this.modeHLS[index] = d;

    // console.log(this.option, this.statusModel, this.modeHLS);
    this.dataPlayer[index] = item;
    // this.checkModel(item, index);
    this.addItem(item, index, d, dv);
  }
  checkModel(item: any, index: number) {
    let tam: any = [];
    let hls, rtsp, mjpeg, ws: any;
    tam = item.output;
    //for(let i=0; i < tam.length)
    hls = tam.hls.enable == 1 ? true : false; //this.isHls(index,item);
    rtsp = tam.rtsp.enable == 1 ? true : false; // this.isRtsp(index,item);
    mjpeg = tam.mjpeg.enable == 1 ? true : false;//this.isMjpeg(index,item);
    ws = tam.ws.enable == 1 ? true : false;
    this.model[index] = { hls: hls, rtsp: rtsp, mjpeg: mjpeg, ws: ws };

  }
  checkMode(mode, d: any, e: any) {
    console.log(e)
    let tam = '';
    switch (mode) {
      case 'hls':
        // if (&& d.output.hls.status === 1) {
        tam = e.codec;
        // }
        break;
    }
    return tam;
  }
  addItem(item, index, model, s: any) {
    //  console.log('luong:' + this.luong[index], model);
    let url_link: string = '';
    let codec: string = '';
    let luongCamera: string = '';
    //  if(this.luong[index]== false){
    switch (model) {
      case 'hls':
        // if (this.modeluong === '1') {
        // if (this.luong[index]) {
        //   luongCamera = 'phu';
        //   if (item.subChannel.output.hls.status == 1) {
        //     url_link = item.subChannel.output.hls.link;
        //     codec = item.subChannel.output.hls.config.codec;
        //   } else {
        //     this.ser.showInfo("Luồng phụ camera: " + item.cameraId + " chưa tốt, chọn luồng khác!");
        //     // return;
        //   }
        // } else {
        // luongCamera = 'chinh';
        // this.dichvu = '0';
        // this.modeluong = '0';
        // if (t.hls.status == 1) {
        url_link = this.appConfig.link + s.link;
        codec = s.codec;
        // }
        // }
        // }
        // else {
        //   luongCamera = 'chinh';
        //   this.dichvu = '0';
        //   this.modeluong = '0';
        //   if (item.output.hls.status == 1) {
        //     url_link = item.output.hls.link;
        //     codec = item.output.hls.config.codec;
        //   }
        //   else {
        //     this.ser.showInfo("Luồng chính : " + item.cameraId + "  chưa tốt, chọn luồng hoặc dịch vụ khác!");
        //     // return;
        //   }

        // }
        break;
      case 'rtsp':
        // luongCamera = 'chinh';
        // this.modeluong = '0';
        // this.dichvu = '1';
        // if (item.output.rtsp.status == 1) {
        url_link = s.link;
        codec = s.codec;
        // }
        // else {
        //   this.ser.showInfo("Rtsp camera: " + item.cameraId + " chưa tốt, chọn dịch vụ khác!");
        //   // return;
        // }
        break;
      case 'rtmp':
        // luongCamera = 'chinh';
        // this.modeluong = '0';
        // this.dichvu = '2';
        // if (item.output.mjpeg.status == 1) {
        url_link = s.link;
        codec = '';
        // }
        // else
        //   this.ser.showInfo("Mjpeg camera: " + item.cameraId + " chưa tốt, chọn dịch vụ khác!");
        break;
      case 'ws':
        luongCamera = 'chinh';
        this.modeluong = '0';
        this.dichvu = '3';
        // if (item.output.ws.status == 1) {
        url_link = s.link;
        codec = '';
        // }
        // else
        //   this.ser.showInfo("Ws camera: " + item.cameraId + " chưa tốt, chọn dịch vụ khác!");
        break;
    }
    // if (this.isNewItem(item) === true) {
    if (this.playerConfig[index] === '') {
      this.playerConfig[index] = {
        url: url_link,
        // url: 'https://filesamples.com/samples/video/webm/sample_1280x720.webm',
        videoID: item.cameraId,      //api/cameras/all?orgId=superorg
        videoName: item.cameraId,    //api/cameras/all?orgId=superorg
        isPlayback: false,  //false
        autoPlay: true,    //false
        autoRestart: false, //false
        service: this.option[index] ? this.option[index].toUpperCase() : '',      //hls
        isPTZ: false,
        codec: codec,
        restream: luongCamera,
        cutPicture: true
      };

      // this.checkIfPlayerDisplayed = true;
      setTimeout(() => {
        this.checkIfPlayerDisplayed = true;
        // console.log('config:' + this.playerConfig[3].codec);
        // console.log(this.listOfSubView);
      }, 100);
      //if()
      this.arrSub = this.playerConfig.slice();
      this.ser.transferData('playersStatus', this.dataPlayer);
      this.ser.transferData('statusT', true);
    } else
      this.ser.showInfo("Layout đã có camera !");
  }

  onfullScreen(e: any) {
    //  console.log(e);
    // this.refreshBtnResize(e);
    setTimeout(() => {
      this.refreshBtnResize(e.id);
      this.listOfPlayersJS.forEach(player => {
        player.resetZoom();
      })
      // console.log(this.dashboard, this.playerConfig)
    }, 400);
  }
  // onEventDichVu(e, id) {
  //   //   console.log(this.dichvu, this.model);
  //   switch (e) {
  //     case 'rtsp':
  //       this.runPlayerMode('rtsp', id, this.dataPlayer[id]);
  //       this.dichvu = '1';
  //       break;
  //     case 'mjpeg':
  //       this.runPlayerMode('mjpeg', id, this.dataPlayer[id]);
  //       this.dichvu = '2';
  //       break;
  //     case 'ws':
  //       this.runPlayerMode('ws', id, this.dataPlayer[id]);
  //       this.dichvu = '3';
  //       break;
  //     case 'hls':
  //       this.runPlayerMode('hls', id, this.dataPlayer[id]);
  //       this.dichvu = '0';
  //       break;
  //   }
  // }
  // runPlayerMode(s: string, idx, data) {
  //   // let tam: any = this.dataPlayer;
  //   //console.log(this.dataPlayer);
  //   this.rmClick(idx);
  //   // console.log('tam: ' + tam);
  //   setTimeout(() => {
  //     this.addItemAll(data, s, idx);
  //   }, 200);


  // }
  rmClick(index) {
    // console.log(this.playerConfig);
    if (index > -1) {
      //  let tam = this.playerConfig[index];
      // this.ccid.listOfCurrentCCID.splice(this.ccid.listOfCurrentCCID.indexOf(tam), 1);
      // this.ccid.queueOfRestartingCCID[index] = '';
      this.playerConfig[index] = '';
      this.dataPlayer[index] = '';
      this.model[index] = '';
      this.statusModel[index] = '';
      this.ser.transferData('playersStatus', this.dataPlayer);
    }
    //   console.log(this.dataPlayer);
  }
  onEventLuong(e, id) {
    //console.log(e, id);
    switch (e) {
      case 'chinh':
        this.modeluong = '0';
        // this.runPlayerLuong('hls', id, this.dataPlayer[id]);
        break;
      case 'phu':
        this.modeluong = '1';
        // this.runPlayerLuong('hls', id, this.dataPlayer[id]);
        break;
    }
  }
  // runPlayerLuong(s: string, idx, data) {

  //   this.checkIfPlayerDisplayed = false;
  //   this.rmClick(idx);
  //   this.indexArr = idx;

  //   setTimeout(() => {
  //     this.addItemAllLuong(data, s, idx);
  //   }, 200);
  // }
  // addItemAllLuong(item, d, index) {
  //   this.option[index] = d;
  //   this.statusModel[index] = d;
  //   if (d == 'hls')
  //     this.modeHLS[index] = this.checkMode('hls', item);
  //   else
  //     this.modeHLS[index] = d;

  //   // console.log(this.modeHLS[index])
  //   this.dataPlayer[index] = item;
  //   this.checkModel(item, index);
  //   this.addItem(item, index, d);
  // }
  onCutVideo(e) {
    //  console.log(e);
    if (this.playerConfig[this.indexArr].codec == 'H264')
      this.listOfPlayersJS.forEach(player => {
        player.clearRec(e.idx);
      });
    else
      this.listOfPlayers.forEach(player => {
        player.clearRec(e.idx);
      })
    // if (e.idx !== 3)
    //   this.playerConfig[e.idx] = '';
  }
  removePlayer() {
    //  console.log(this.playerConfig);
    if (this.playerConfig[this.indexArr].codec === 'H264') {
      // setTimeout(() => {
      this.listOfPlayersJS.forEach(player => {
        player.killPlayer();
      });
      // }, 200);
    }
    else {
      // setTimeout(() => {
      this.listOfPlayers.forEach(player => {
        player.killPlayer();
      })
      // }, 200);

    }
  }
}
