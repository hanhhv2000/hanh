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
  // @ViewChildren(IvmsplayerComponent) listOfPlayers: QueryList<IvmsplayerComponent>;
  @ViewChildren(SubviewComponent) listOfSubView: QueryList<SubviewComponent>;
  dashboard: Array<GridsterItem>;
  subscription: Subscription[] = [];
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
  constructor(private ser: ShareDataService, private api: ApiService,
    private appConfig: AppConfigService,) { }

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
        this.GridDefault(this.dashboardList);
      }
    }
    catch (err) {
      this.ser.showError('Lỗi load data: ' + err);
    }
  }
  receiveCamera() {
    this.subscription.push(this.ser.subscribe('sendCamDoubleClick', msg => {
      this.dataCamera = JSON.parse(msg);
      const t = this.selectedService(this.dataCamera)
      if (this.dataCamera !== '') {
        this.checkIfPlayerDisplayed = false;
        this.rmClick(this.indexArr);
        setTimeout(() => {
          this.addCameraId(this.playerConfig, this.dataCamera, t.e);
        }, 200);
      }
    }));
  }
  receiveRecVideo() {
    this.subscription.push(this.ser.subscribe('recVideo', msg => {
      let d = msg;
      if (msg) {
        this.refreshBtnSub(d.id, d.idx);
      }
    }));
  }
  resetZoom() {
    this.listOfSubView.forEach(p => {
      setTimeout(() => {
        p.resetZoom();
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
    for (let i = 0; i < this.dashboard.length; i++) {
      if (!('id' in this.dashboard[i]))
        this.dashboard[i].id = i;
    }
    this.playerConfig = Array(lst.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');

    // }
    this.changedOptions();
    // this.ser.transferData('Live', true);
    setTimeout(() => {
      this.refresh_size();
    }, 200);
  }
  refresh_size() {
    if (this.options.api) {
      this.options.api.resize();
    }
    // this.changedOptions();
  }
  addCameraId(playerConfig, dataCamera, dv) {
    if (playerConfig.length > 0) {
      let j = this.indexArr;
      let resultCheck = dv.dichvu;// this.checkLiveLink(dataCamera);
      this.option[j] = resultCheck;
      if (resultCheck == 'hls')
        this.modeHLS[j] = this.checkMode('hls', dataCamera, dv);
      else
        this.modeHLS[j] = resultCheck;
      this.addItem(dataCamera, this.indexArr, resultCheck, dv);
    }
  }
  isMode(m: any, index) {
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
    let tam, tam1: any;
    let idx = index < this.indexArr ? index : index + 1;
    setTimeout(() => {
      tam = this.box.getElementsByTagName('gridster-item')[idx];
      let tam2 = tam.getElementsByTagName('div')[0];
      if (tam2.offsetHeight < tam.offsetHeight)
        tam2.setAttribute('style', 'height:' + tam.offsetHeight);
      tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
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
    }, 100);
  }
  refreshBtnResize(cameraId): void {
    let t = cameraId + '-player-container';
    // let tam, tam1, tam2: any;
    setTimeout(() => {
      let tam = this.box.getElementsByClassName(t)[0];
      let tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      let tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      let motion = this.box.getElementsByClassName(cameraId + '-player-motionBtn');
      if (tam.offsetHeight < 81) {
        tam1[0].setAttribute('style', 'height:40%; width:20px; top:20%');
        tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
        motion[0].setAttribute('style', 'height:15px; width:15px; top:53% ;padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight < 98 && tam.offsetHeight >= 81) {
        tam1[0].setAttribute('style', 'height:40%; width:20px; top:28%');
        tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
        motion[0].setAttribute('style', 'height:20px; width:20px; top:76% ;padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight < 105 && tam.offsetHeight >= 98) {
        tam1[0].setAttribute('style', 'height:45%; width:20px; top:30%');
        tam2[0].setAttribute('style', 'top: 20%; font-size: 0.8em;');
        motion[0].setAttribute('style', 'height:20px; width:20px; top:75% ;padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight < 174 && tam.offsetHeight >= 105) {
        tam1[0].setAttribute('style', 'height:30%; width:20px; top:30%');
        tam2[0].setAttribute('style', 'top: 18%; font-size: 0.9em;');
        motion[0].setAttribute('style', 'height:23px; width:23px; top:72% ;padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight < 262 && tam.offsetHeight >= 174) {
        tam1[0].setAttribute('style', 'height:24%; width:23px; top:20%');
        tam2[0].setAttribute('style', 'top: 12%; font-size: 1em;');
        motion[0].setAttribute('style', 'height:22px; width:22px; top:48%; padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight < 349 && tam.offsetHeight >= 262) {
        tam1[0].setAttribute('style', 'height:22%; width:25px; top: 18%');
        tam2[0].setAttribute('style', 'top: 10%;');
        motion[0].setAttribute('style', 'height:25px; width:25px; top:45%;padding-top: 5px;padding-bottom: 5px; ');
      } else if (tam.offsetHeight < 525 && tam.offsetHeight >= 349) {
        tam1[0].setAttribute('style', 'height:16%; width:25px; top:15%');
        tam2[0].setAttribute('style', 'top:8%');
        motion[0].setAttribute('style', 'height:25px; width:25px; top:35% ;padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight < 650 && tam.offsetHeight >= 525) {
        tam1[0].setAttribute('style', 'height:13%; width:25px; top:15%');
        tam2[0].setAttribute('style', 'top:6%');
        motion[0].setAttribute('style', 'height:25px; width:25px; top:30% ;padding-top: 5px;padding-bottom: 5px;');
      } else if (tam.offsetHeight >= 650) {
        tam1[0].setAttribute('style', 'height:9%; width:25px; top:9%');
        tam2[0].setAttribute('style', 'top:5%;');
        motion[0].setAttribute('style', 'height:25px; width:25px; top:20% ;padding-top: 5px;padding-bottom: 5px;');
      }
    }, 100);
  }
  ngOnDestroy() {
    try {
      if (this.subscription) {
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
      // this.ccid.socketEventWithFilter.unsubscribe();
    } catch (error) {

    }

  }
  allow_Drop(ev) {
    ev.preventDefault();
  }
  drop(ev, target) {
    ev.preventDefault();
    var item = JSON.parse(ev.dataTransfer.getData("item"));
    const s = this.selectedService(item);
    if (item.run_status == 2) {
      this.addCameraId(this.playerConfig, item, s.e);
    } else {
      this.ser.showInfo('Camera chưa kích hoạt!');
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
  locdataH264(d) {
    let tam: number = 0;
    if (!this.appConfig.isApp) {
      if (d.dichvu == 'hls')
        tam = d.codec == 'H264' ? 0 : 1;
      else
        tam = 2;
    }
    else {
      tam = 1;
    }
    return tam
  }
  ngAfterViewInit() {
    this.ser.transferData('playersStatus', '');
    this.receiveCamera();
    this.receiveRecVideo();
    this.gridSelect();
    this.box = this.grdCam.first.nativeElement;
    setTimeout(() => {
      this.mainLayout();
    }, 500);

  }
  mainLayout() {
    this.maxList = [];
    let max: number;
    setTimeout(() => {
      let temp: any = Array.from(this.box.getElementsByTagName('gridster-item'));
      this.maxList = temp.map((d: any) => d.offsetHeight);
    }, 500);
    setTimeout(() => {
      max = Math.max(...this.maxList);
      this.indexArr = this.maxList.indexOf(max);
    }, 500);
  }

  gridSelect() {
    this.subscription.push(this.ser.subscribe('Layout', msg => {
      this.onClearPreset();
      this.GridDefault(msg);
      this.mainLayout();
    }))
  }
  onClearPreset() {
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.dashboard = [];
    this.playerConfig = [];
    this.changedOptions();
  }

  addItemAll(item, d, index, dv: any) {
    this.option[index] = d;
    if (d === 'hls')
      this.modeHLS[index] = this.checkMode('hls', item, dv);
    else
      this.modeHLS[index] = d;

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
    let tam = '';
    switch (mode) {
      case 'hls':
        tam = e.codec;
        break;
    }
    return tam;
  }
  addItem(item, index, model, s: any) {
    let url_link: string = '';
    let codec: string = '';
    let service: string = '';
    let luongCamera: string = '';
    // if (model == 'hls' && s.codec == 'H264') {
    if (item.run_status == '2') {
      // url_link = this.appConfig.link + s.link;
      // codec = s.codec;
      switch (model) {
        case 'hls':
          if (s.codec == 'H264') {
            url_link = this.appConfig.link + s.link;
            codec = s.codec;
            service = s.dichvu;
          } else {
            url_link = this.appConfig.link + s.link;
            codec = s.codec;
            service = 'webm';
          }
          break;
        case 'rtsp':
          url_link = s.link;
          codec = 'H265';
          service = 'webm';

          break;
        case 'rtmp':
          url_link = s.link;
          codec = 'H265';
          service = s.dichvu;

          break;
        case 'ws':
          url_link = s.link;
          codec = s.codec;
          service = 'mjpeg';
          break;
      }
      // if (this.isNewItem(item) === true) {
      if (this.playerConfig[index] === '') {
        this.playerConfig[index] = {
          url: url_link,
          videoID: item.cameraId,      //api/cameras/all?orgId=superorg
          videoName: item.cameraId,    //api/cameras/all?orgId=superorg
          isPlayback: false,  //false
          autoPlay: true,    //false
          autoRestart: false, //false
          service: service.toUpperCase(),// this.option[index] ? this.option[index].toUpperCase() : '',      //hls
          isPTZ: false,
          codec: codec,
          restream: luongCamera,
          cutPicture: true
        };
        setTimeout(() => {
          this.checkIfPlayerDisplayed = true;
        }, 100);
        //if()
        this.arrSub = this.playerConfig.slice();
        console.log('arrSub', this.arrSub);
        this.dataPlayer[index] = item;
        this.ser.transferData('playersStatus', this.dataPlayer);
        this.ser.transferData('statusT', true);
      } else
        this.ser.showInfo("Layout đã có camera !");
    }
    else
      this.ser.showInfo('Luồng chưa tốt!');
    // } else
    //   this.ser.showInfo('Luồng không hợp lệ với tính năng này');
  }

  onfullScreen(e: any) {
    this.refreshBtnResize(e.id);
  }

  rmClick(index) {
    if (index > -1) {
      this.playerConfig[index] = '';
      this.model[index] = '';
      this.statusModel[index] = '';
      this.dataPlayer.splice(index, 1);
      this.ser.transferData('playersStatus', this.dataPlayer);
    }
  }
  onEventLuong(e, id) {
    switch (e) {
      case 'chinh':
        this.modeluong = '0';
        break;
      case 'phu':
        this.modeluong = '1';
        break;
    }
  }

  onCutVideo(e) {
    if (this.playerConfig[this.indexArr].codec == 'H264')
      this.listOfPlayersJS.forEach(player => {
        player.clearRec(e.idx);
      });
    // else
    //   this.listOfPlayers.forEach(player => {
    //     player.clearRec(e.idx);
    //   })
  }
  removePlayer() {
    if (this.playerConfig[this.indexArr].codec === 'H264') {
      this.listOfPlayersJS.forEach(player => {
        player.killPlayer();
      });
    }
    // else {
    //   this.listOfPlayers.forEach(player => {
    //     player.killPlayer();
    //   })
    // }
  }
}
