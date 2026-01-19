import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridType } from 'angular-gridster2';
import { Config_Cam, resize_scr, share_layoutConfigCam, spiner_sig, User } from '../../../services/share-data';
import { AppConfigService } from '../../../services/app-config.service';
import { ShareDataService } from '../../../services/share-data.service';
import { AuthService } from '../../../services/auth.service';
import { ApiService } from '../../../services/api.service';
import { GeneralService } from '../../../services/general.service';
import { Subscription } from 'rxjs';
import { IvmsplayerVideoJSComponent } from '../../../utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';

declare var QRCode: any;
declare global {
  interface Window {
    display_cam_global_this: any;
  }
}
interface Style {
  value: string;
  viewValue: string;
}
// const linkNew ='http://localhost:1111/send_mjpeg/<CCID>/@@@<input>';

@Component({
  selector: 'app-display-cam',
  templateUrl: './display-cam.component.html',
  styleUrls: ['./display-cam.component.css']
})
export class DisplayCamComponent implements AfterViewInit, OnInit, OnDestroy {
  @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS!: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  user: User = { firstName: "", lastName: "" };
  public browserRefresh: boolean = false;
  dashboard:any[]=[];
  playerConfig: any = [];

  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string = '';
  rb_value: number = 0;
  sig_resize: resize_scr = { tinhieu: false };
  idx: any;
  box: any;
  option: any = [];
  data = [];
  timer = '';
  timeLeft: number = 0;
  interval: any;
  time = true;
  config: any;
  constructor(
    private globalConfig: AppConfigService,
    private ser: ShareDataService,
    private auth: AuthService,
    private api: ApiService,
    private linkMjpeg: GeneralService,
    private cdr: ChangeDetectorRef


  ) {

  }
  sharedData!: share_layoutConfigCam; 
  subscription: Subscription[] = [];
  resize: resize_scr = { tinhieu: false };
  sig: spiner_sig = { signal: false };
   camid: string = '';
  dataPlayer: any = [];
  model: any = [];
  statusModel: any = [];
  statusLuong: any = [];
  luong: any = [];
  hls: any;
  rtsp: any;
  mjpeg: any;
  modeHLS: any = [];
  cameraArr: any = [];
  opt: any = [];
  dichvu: string = '';
  modeluong: string = '';
  spinnerVisible: boolean = false;
  options: GridsterConfig = {
    gridType: GridType.Fit,
    margin: 2,
    setGridSize: true,
    enableEmptyCellDrop: true,
    dropOverItems: false,
    enableEmptyCellClick: true,
    useTransformPositioning: true,
    displayGrid: 'none',
    disableScrollHorizontal: true,
    disableScrollVertical: true,
    resizable: {
      enabled: true
    },
    draggable: {
      enabled: true,
    },
    swap: true,
    pushItems: true,
    maxCols: this.col,
    maxRows: this.row,

  };
  Cam_Config: Config_Cam = {
    url: '',          //api/cameras/status?orgId=superorg
    videoID: '',      //api/cameras/all?orgId=superorg
    videoName: '',    //api/cameras/all?orgId=superorg
    isPlayback: false,  //false
    autoPlay: false,    //false
    autoRestart: false, //false
    service: 'hls',      //hls
    isPTZ: false
  }
  camConfig: any = [];
  dialogResult: any;


  ngOnInit() {
    this.GridDefault();
    this.GridResize();
  }
  ngAfterViewInit() {
    this.ReceiveData();
    this.receiverCameraSelected();
    this.removeCameraSelected();
    this.ser.transferData('playersStatus', '');
    this.box = this.grdCam.first.nativeElement;
  }

  onfullScreen(e: any) {
    this.refreshBtnResize(e.id);
  }
  receiverCameraSelected() {
    this.subscription.push(this.ser.subscribe("getCameraSelected", (msg: any) => {
      this.getCameraById(msg.id).then(data => {
        const idx = this.getEmptySlotIndex();
        if (idx !== -1) {
          if (data.live_stream_hls_ivms !== '')
            this.addItem(data, idx, 'hls', { link: data.live_stream_hls_ivms });
          else {
            this.ser.showInfo('Camera ' + data.name + ': không có link hls!');
             this.ser.transferData('NotHLS', data);
            return;
          }
        }
        else {
          this.ser.showWarn('Đã đầy layout !');
          this.ser.transferData('fullDashboard', false);
          return;
        }
      });
      // }
      // }
    }));
  }
  isDashboardFull(): boolean {
    return this.playerConfig.every((d: any) => d !== null);
  }
  removeCameraSelected() {
    this.subscription.push(this.ser.subscribe("removeCameraSelected", (msg: any) => {
      this.playerConfig.forEach((d: any) => {
        if (d !== null) {
          const parts = d.videoID.split("_");
          if (msg.id == parts[1])
            this.rmClick(parts[2]);
        }
      });
    }))
  }

  getEmptySlotIndex(): number {
    return this.playerConfig.findIndex((c: any) => c === null);
  }

  ReceiveData() {
    this.subscription.push(this.ser.subscribe('Layout', (msg: any) => {
      console.log('msg',msg)
      this.sharedData = msg;
      if (this.interval) {
        // this.toast.info('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !', 'Thông báo', {
        //   tapToDismiss: true
        // });
        this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !')
      } else {
        // this.onClearPreset();
        setTimeout(() => {
          this.GridData(msg);
        }, 100);

      }
    }));
  }

  onCustomConfirm() {

  }
  GridResize() {
    this.subscription.push(this.ser.subscribe('resizeSignalLive', d => {
      if (d) {
        setTimeout(() => {
          this.refresh_size();
        }, 200);
      }
    }))

  }
  refresh_size() {
    if (this.options.api)
      // this.options.api.resize();
      this.changedOptions();
  }
  GridDefault() {
    this.options.maxCols = 2;
    this.options.maxRows = 2;
    this.dashboard = [
      { cols: 1, rows: 1, y: 0, x: 0, id: 0 },
      { cols: 1, rows: 1, y: 0, x: 1, id: 1 },
      { cols: 1, rows: 1, y: 1, x: 0, id: 2 },
      { cols: 1, rows: 1, y: 1, x: 1, id: 3 }
    ];
    this.playerConfig = Array(this.dashboard.length).fill(null);
    this.option = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.changedOptions();
    setTimeout(() => {
      this.ser.transferData('statusDashboard', this.dashboard);
    }, 200);
    this.cdr.detectChanges();
  }

  GridData(datashare: share_layoutConfigCam) {
// console.log('1111111111111111');
    this.playerConfig = [];
    this.options = {
      ...this.options,
      maxCols: datashare.cols,
      maxRows: datashare.rows
    };
    this.dashboard = (datashare.dashboard || []).map((item:any, i:any) => ({
      ...item,
      id: item.id ?? i
    }));
    const len = this.dashboard.length;
    this.playerConfig = Array(len).fill(null);
    this.option = Array(len).fill('');
    this.modeHLS = Array(len).fill('');
    setTimeout(() => {
      this.ser.transferData('statusDashboard',[...this.dashboard]);
    }, 300);
    this.changedOptions();
    this.cdr.detectChanges();
  }
  async getCameraById(Id: string) {
    try {
      const res = await this.api.getCameraById_aicam(Id)
      if (res.status === 'OK') {
        return this.cameraArr = res.data;
      }

    }
    catch (err) {
      console.log(err);
    }
  }
  chkItemArrEmpty(arr: any): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== '')
        return true;
    }
    return false;

  }

  onClearPreset() {
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.dashboard = [];
    this.playerConfig = [];
    this.changedOptions();
  }
  
  isOverflowing(el: any) {
    return (el.offsetWidth < el.scrollWidth);
  }
  // open_dialog() {
  //   this.modal.open(this.user);
  // }
  saveLayout(ten: string): any {
    let infor: any = this.auth.userInfo?.userData;  //: userInformation = new userInformation;
    let cam: any = this.sharedData;
    let tam: boolean = false;

    if (cam.Id !== '') {
      if (infor['data'] !== undefined) {
        let prev_userData = infor['data'];
        for (let i = 0; i < prev_userData.length; i++) {
          if (prev_userData[i].Name === ten && prev_userData[i].Id === cam.Id) {
            tam = true;
            break;
          }
        }
        if (!tam) {
          cam.Name = ten;
          cam.Id = cam.Id + '_' + ten;
          const obj = Object.assign({}, cam); // convert arr to obj
          infor['data'].push(obj);
          // this.save_layout(infor);
        }
        else {
          // this.toast.info('Layout đã có trong danh sách', 'Thông báo', {
          //   tapToDismiss: true
          // })
          this.ser.showInfo('Layout đã có trong danh sách')
        }
      } else {
        infor = { "data": this.data };
        // this.save_layout(infor);
      }
    } else {
      // this.toast.info('Chưa chọn Camera Layout ! ', 'Thông báo', {
      //   tapToDismiss: true
      // })
      this.ser.showInfo('Chưa chọn Camera Layout !')
    }

  }

  private trans_sig_pin(sig: boolean) {
    let new_sig = new spiner_sig();
    new_sig.signal = sig;
    this.ser.changeSig(new_sig);

  }
  changedOptions() {
    if (this.options.api) {
      // this.options.api.optionsChanged();
    }
  }
  result(event: any) {
    this.data = event.value;
  }
  checkValues(values: number) {
    if (this.playerConfig.length > values)
      return true;
    else
      return false;
  }
  ngOnDestroy() {
    try {
      if (this.subscription) {
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
    } catch (error) {
    }
  }
  layoutmodalHit(element: any) {
    console.log(element);
  }
  runPlayerMode(s: string, idx: any, data: any) {
    this.rmClick(idx);
    setTimeout(() => {
      this.addCameraId(data, idx, s);
    }, 200);

  }
  isMode(m: any, index: any) {
    if (m === 'hls') {
      if (this.modeHLS[index] === 'H264')
        return true;
      else
        return false;
    }
    else
      return false;
  }
  checkMode(mode: any, d: any) {
    let tam = '';
    switch (mode) {
      case 'hls':
        tam = d.codec;
        break;
    }
    return tam;

  }
  drop(ev: DragEvent, target: any) {
    ev.preventDefault();
    if (this.interval) {
      this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !');
    } else {
      var item = ev.dataTransfer?.getData("item") !== undefined ? JSON.parse(ev.dataTransfer?.getData("item")) : null;
      this.getCameraById(item._id).then(data => {
        this.addItem(data, target.idx, 'hls', { link: data.live_stream_hls_ivms })
      });
    }
  }

  addCameraId(item: any, index: any, d: any) {
    this.option[index] = d.e.dichvu;
    if (d.e.dichvu == 'hls')
      this.modeHLS[index] = this.checkMode('hls', d.e);
    else
      this.modeHLS[index] = d.e.dichvu;

    this.addItem(item, index, d.e.dichvu, d.e);
  }
  locdataH264(d: any) {
    let tam: number = 0;
    if (!this.globalConfig.isApp) {
      if (d.e.dichvu == 'hls')
        tam = d.e.codec == 'H264' ? 0 : 1;
      else
        tam = 2;
    }
    else {
      tam = 1;
    }
    return tam
  }

  addItemAll(item: any, d: any, index: any, dv: any) {
    this.dataPlayer[index] = item;
    setTimeout(() => {
      this.addItem(item, index, d, dv);
    }, 200);
  }
  checkLiveLink(item: any) {
    if (item)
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
  checkModel(item: any, index: number) {
    this.model[index] = {};
    setTimeout(() => {
      this.model[index] = {
        'hls': item.output.hls.enable === 1 ? true : false,
        'mjpeg': item.output.mjpeg.enable === 1 ? true : false,
        'rtsp': item.output.rtsp.enable === 1 ? true : false,
        'ws': item.output.ws.enable == 1 ? true : false
      };
    }, 500);
  }

  addItem(item: any, index: any, model: any, s: any) {
    if (this.isNewItem(item, index)) {
      if (this.playerConfig[index] === null) {
        this.playerConfig[index] = this.inputConfigCamera(item, index);
        this.dataPlayer[index] = item;
        this.ser.transferData('playersStatus', this.dataPlayer);
      } else
        this.ser.showInfo("Layout đã có camera !");
    } else {
      this.ser.showInfo("Camera đã được thêm vào dashboard");
    }

  }

  inputConfigCamera(item: any, index: any) {

    return {
      url: item.live_stream_hls_ivms,
      videoID: 'cam_' + item._id + '_' + index,      //api/cameras/all?orgId=superorg
      videoName: item.name,    //api/cameras/all?orgId=superorg
      isPlayback: false,  //false
      autoPlay: true,    //false
      autoRestart: false, //false
      service: 'HLS',      //hls
      isPTZ: false,
      codec: 'H264',
      restream: item.live_stream_hls,
      cutPicture: false,
      isTrueOut: null,
      configPtz: null
    };
  }
  chonLuong(item: any, index: any, model: any, s: any) {
    let url_link: string = '';
    let codec: string = '';
    let luongCamera: string = '';
    let infor: string = '';
    let service: string = '';
    switch (model) {
      case 'hls':
        if (item.run_status === '2') {
          if (s.codec == 'H264') {
            url_link = this.globalConfig.link + s.link;
            codec = s.codec;
            service = s.dichvu;
          }
          else {
            url_link = this.globalConfig.link + s.link;
            codec = s.codec;
            service = s.dichvu;
          }
        }
        else {
          infor = " Luồng hls không tốt !";
        }
        break;
      case 'rtsp':
        if (item.run_status === '2') {
          url_link = s.link;
          codec = 'H265';
          service = s.dichvu;
        }
        else {
          infor = " Luồng rtsp chưa tốt!";
        }
        break;
      case 'rtmp':
        if (item.run_status === '2') {
          url_link = s.link;
          codec = 'H265';
          service = s.dichvu;
        }
        else
          infor = " Luồng rtmp chưa tốt!";
        break;
      case 'ws':

        if (item.run_status === '2') {
          url_link = this.linkMjpeg.getSendMjpegLink(item.cameraId, s.link);
          codec = s.codec;
          service = s.dichvu;
        }
        else
          infor = " Luồng ws chưa tốt!";
        // }
        break;
    }
    return {
      url_link,
      codec,
      luongCamera,
      infor,
      service
    }
  }

  isNewItem(newItem: any, idx: number): boolean {

    let isNew = true;
    this.playerConfig.forEach((item: any) => {
      if (item !== null) {
        const idCam = this.getIdCamera(item.videoID);
        if (isNew && idCam == newItem._id) {
          isNew = false;
        }
      }
    });
    return isNew;
  }
  getIdCamera(str: string) {
    if (typeof str === 'string' && str.startsWith('cam'))
      return str.split('_')[1];
    else
      return str;
  }
  allowDrop(ev: any, idx: any) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy"
    this.idx = '';
    this.idx = idx;

  }
  allow_Drop(ev: any) {
    ev.preventDefault();

  }
  ListOutHover(index: any) {

  }
  // trackBy(index: number, item: GridsterItem) {
  //   return item.id;
  // }
  rmClick(index: any) {
    if (index > -1) {
      let tam = this.playerConfig[index];
      this.stopliveCamera(index);
      this.playerConfig[index] = null;
      this.option[index] = '';
      this.dataPlayer.splice(index, 1);
      this.ser.transferData('playersStatus', tam);
    }
  }
  stopliveCamera(index: number) {
    if (this.listOfPlayersJS.length > 0) {
      this.listOfPlayersJS.forEach(player => {
        if (player['config'].videoID == this.playerConfig[index].videoID) {
          player.stopAndRemoveVideo();
        }
      })
    }
  }
  removeAllCamera() {
    
  }

  refreshBtnResize(cameraId: string): void {
    let t = 'cam_' + cameraId + '-player';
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
  stopVideoPlayer() {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      // this.listOfPlayers.forEach(player => {
      //   this.playerConfig.forEach((d, idx) => {
      //     if (player['config'].videoID === d.videoID) {
      //       player.pauseVideo();
      //       this.rmClick(idx);
      //     }
      //   })
      // });

    }
  }
  stopVideoPlayerJS() {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      // this.listOfPlayersJS.forEach(player => {
      //   this.playerConfig.forEach((d, idx) => {
      //     if (player['config'].videoID === d.videoID) {
      //       player.pauseVideo();
      //       this.rmClick(idx);
      //     }
      //   })
      // });

    }
  }

  onEventLuong(e: any, id: any) {
    switch (e) {
      case 'chinh':
        this.modeluong = '0';
        this.runPlayerLuong('hls', id, this.dataPlayer[id]);
        break;
      case 'phu':
        this.modeluong = '1';
        this.runPlayerLuong('hls', id, this.dataPlayer[id]);
        break;
    }
  }
  isChinh(id: any) {
    return true
  }
  isPhu(id: any) {
    return true;
  }
  runPlayerLuong(s: string, idx: any, data: any) {
    this.rmClick(idx);
    setTimeout(() => {
      // this.addItemAllLuong(data, s, idx);
      this.addCameraId(data, idx, s);
    }, 200);
  }
  onEventDichVu(e: any, id: any) {
    switch (e) {
      case 'rtsp':
        // this.dichvu = '1';
        this.runPlayerMode('rtsp', id, this.dataPlayer[id]);
        break;
      case 'mjpeg':
        this.runPlayerMode('mjpeg', id, this.dataPlayer[id]);
        break;
      case 'ws':
        this.runPlayerMode('ws', id, this.dataPlayer[id]);
        break;
      case 'hls':
        this.runPlayerMode('hls', id, this.dataPlayer[id]);
        break;
    }
  }
  stopVideo() {
    // if (this.listOfPlayersJS.length > 0) {
    //   this.listOfPlayersJS.forEach(player => {
    //     // this.playerConfig.forEach((d, idx) => {
    //     player.killPlayer();
    //     // })
    //   })
    // }
    // if (this.listOfPlayers.length > 0) {
    //   this.listOfPlayers.forEach(player => {
    //     // this.playerConfig.forEach((d, idx) => {
    //     player.killPlayer();
    //     // })
    //   })
    // }
  }


}
