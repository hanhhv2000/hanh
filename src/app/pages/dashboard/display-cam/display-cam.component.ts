import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, QueryList, signal, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import { Config_Cam, resize_scr, share_layoutConfigCam, spiner_sig, User } from '../../../services/share-data';
import { AppConfigService } from '../../../services/app-config.service';
import { ShareDataService } from '../../../services/share-data.service';
import { AuthService } from '../../../services/auth.service';
import { ApiService } from '../../../services/api.service';
import { GeneralService } from '../../../services/general.service';
import { Subscription } from 'rxjs';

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
  // @ViewChild('layoutModal') modal: LayoutComponent;
  // @ViewChild(ConfirmComponent) modalfavList: ConfirmComponent;
  // @ViewChild(SequenceComponent) modalSeq: SequenceComponent;
  // @ViewChild(SequenceAppComponent) modalSeqApp: SequenceAppComponent;
  // @ViewChildren(IvmsplayerComponent) listOfPlayers: QueryList<IvmsplayerComponent>;
  // @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  user: User = { firstName: "", lastName: "" };
  public browserRefresh: boolean = false;
  dashboard: Array<GridsterItem> = [];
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
  sharedData: share_layoutConfigCam = {
    cols: 0,
    rows: 0,
    dashboard: [],
    playerConfig: [],
    Name: '',
    Id: '',
    status: false,
    codec: '',
    restream: ''
  };
  subscription: Subscription[] = [];
  resize: resize_scr = { tinhieu: false };
  sig: spiner_sig = { signal: false };
  lst: share_layoutConfigCam = {
    cols: 0,
    rows: 0,
    dashboard: [],
    playerConfig: [],
    Name: '',
    Id: '',
    status: false,
    codec: '',
    restream: ''
  };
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
    // this.ReceivePreset();
    // this.GridDefault();

    // this.UpdateFavoriteLayout();
    // this.DeleteFavoriteLayout();
    this.ser.transferData('playersStatus', '');
    // if (this.interval) {
    //   this.stopTimer();
    // }
    this.box = this.grdCam.first.nativeElement;
  }

  onfullScreen(e: any) {
    this.refreshBtnResize(e.id);
  }

  DeleteFavoriteLayout() {
    this.subscription.push(this.ser.subscribe("DeleteFavoriteSuccess", msg => {
      if (msg) {
        this.GridDefault();
      }
    }));
  }
  UpdateFavoriteLayout() {
    this.subscription.push(this.ser.subscribe("UpdateFavoriteLayout", msg => {
      if (msg !== null || msg !== undefined) {
        let data = msg;
        this.saveFavorite(data);
      }
    }));
  }
  async saveFavorite(favoritelist: any) {
    this.spinnerVisible = true;
    let isUpdate = false;
    let id = '';
    let str = '';
    if (favoritelist.Id === '') {
      id = '_' + this.ser.convertViToEn(favoritelist.Name);
      str = 'Tạo mới ';
    }
    else {
      id = favoritelist.Id;
      str = 'Cập nhật Preset ';
      isUpdate = true;
    }
    try {
      let res = null;
      if (!isUpdate) {
        res = await this.api.createUpdateFavorite(id, favoritelist.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols!, this.options.maxRows!, 1);
        // else if (isUpdate && this.ser.currentPlayingPreset != null)
        // { 
        //   res = await this.api.createUpdateFavorite(id, this.ser.currentPlayingPreset.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols, this.options.maxRows, 1);
      } else {
        res = await this.api.createUpdateFavorite(id, favoritelist.Name, JSON.stringify(favoritelist.dashboard), JSON.stringify(favoritelist.playerConfig), favoritelist.cols, favoritelist.rows, 1);
      }
      if (res.code === 1) {
        this.ser.showSuccess(str + 'thành công!');
        this.ser.transferData('UpdateFavoriteLayoutComplete', true);
        this.spinnerVisible = false;
      }
    }
    catch (err) {
      this.ser.showError('Lỗi : ' + err);
      this.spinnerVisible = false;
    }

  }
  ReceiveData() {
    this.subscription.push(this.ser.subscribe('Layout', (msg:any) => {
      this.sharedData = msg;
      if (this.interval) {
        // this.toast.info('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !', 'Thông báo', {
        //   tapToDismiss: true
        // });
        this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !')
      } else {
        // this.onClearPreset();
        setTimeout(() => {
          this.GridData(this.sharedData);
        }, 100);

      }
    }));
  }
  // ReceivePreset() {
  //   this.subscription.push(this.ser.subscribe("transferDataPreset", msg => {
  //     if (this.interval) {
  //       // this.toast.info('Đang chạy tuần tự, vui lòng tắt thao tác này !', 'Thông báo', {
  //       //   tapToDismiss: true
  //       // });
  //        this.ser.showInfo('Đang chạy tuần tự, vui lòng tắt chạy tuần tự !')
  //     } else {
  //       if (msg !== null) {
  //         if (msg.preset.length > 0) {
  //           this.time = false;
  //           this.ser.transferData('transferTimer', true);
  //           setTimeout(() => {
  //             this.refresh_size();
  //           }, 300);
  //           this.startTimer(msg.time, msg.preset);
  //         }
  //         else {
  //           // this.toast.info('Sequence không có Preset!', 'Thông báo');
  //            this.ser.showInfo('Sequence không có Preset!')
  //           this.time = true;
  //           if (this.interval) {
  //             this.stopTimer();
  //           }
  //           return false;
  //         }
  //       }
  //     }
  //   }));

  // }
  // startTimer(time: any, preset: any) {
  //   clearInterval(this.interval);
  //   this.interval = false;
  //   this.timeLeft = parseInt(time);
  //   let i = 0;
  //   this.onClearPreset();
  //   this.onShowPreset(preset[i]);
  //   i++;

  //   this.interval = setInterval(() => {
  //     if (this.timeLeft > 1) {
  //       this.timeLeft--;
  //     } else {
  //       if (i < preset.length) {
  //         this.timeLeft = parseInt(time);
  //         this.onClearPreset();
  //         this.onShowPreset(preset[i]);
  //         i++;
  //         if (i > preset.length - 1)
  //           i = 0;
  //       }
  //     }
  //   }, 1000);
  // }
  // stopTimer() {
  //    this.removeAllCamera();
  //   clearInterval(this.interval);
  //   this.interval = false;
  //   this.onClearPreset();
  //   this.GridDefault();
  //   this.ser.transferData('transferTimer', false);
  //   setTimeout(() => {
  //     this.refresh_size();
  //   }, 300);
  //   this.time = true;

  // }
  // pauseTimer() {
  //   clearInterval(this.interval);
  // }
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

      this.playerConfig = Array(this.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.changedOptions();
    this.ser.transferData('statusT', false);
    console.log('this.playerConfig ', this.playerConfig)
    this.cdr.detectChanges();
  }

  GridData(datashare: share_layoutConfigCam) {
  
    this.playerConfig = [];
    this.options = {
      ...this.options,
      maxCols: datashare.cols,
      maxRows: datashare.rows
    };
    this.dashboard = datashare.dashboard.map((item, i) => ({
      ...item,
      id: item.id ?? i
    }));
    const len = this.dashboard.length;
    this.playerConfig = Array(len).fill('');
    this.option = Array(len).fill('');
    this.modeHLS = Array(len).fill('');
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
  onShowPreset(datashare: share_layoutConfigCam) {
    this.playerConfig = [];
    let tam: any;
    this.options.maxCols = datashare.cols;
    this.options.maxRows = datashare.rows;
    this.dashboard = datashare.dashboard;
    this.playerConfig = Array(datashare.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    for (let j = 0; j < datashare.playerConfig.length; j++) {
      this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
        this.option[j] = datashare.playerConfig[j].isTrueOut.dichvu;
        let resultCheck = datashare.playerConfig[j].isTrueOut.dichvu;// this.checkLiveLink(data);
        if (resultCheck == 'hls')
          this.modeHLS[j] = this.checkMode('hls', datashare.playerConfig[j]);
        else
          this.modeHLS[j] = resultCheck;
        data.forEach((m: any) => {
          m.profileList.forEach((n: any) => {
            // if(n.ProfileID ==datashare.playerConfig[j].isTrueOut. )
            tam = n.output.filter((k: any) => {
              const key = Object.keys(k);
              // if (k[`${key[0]}`] === 'hls'){
              if (k[`${key[0]}`].outputID == datashare.playerConfig[j].isTrueOut.outputID)
                return true;
              else
                return false;
            })
          })
        })
        if (tam && data[0].run_status == '2') {
          this.playerConfig[j] = datashare.playerConfig[j];
        }
      })
      this.refreshBtnResize(datashare.playerConfig[j].videoID);
    }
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
        console.log('item', item);
        this.addItem(data, target.idx, 'hls', { link: data.live_stream_hls_ivms })
      });
    }
  }
  // selectedService(s: any) {
  //   let a: number;
  //   let b: number;
  //   let c: string;
  //   let e: any;
  //   s.input.forEach((d:any, idx:any) => {
  //     a = d.service.findIndex((e:any) => e.selected === true && e.locked == false);
  //     if (a > -1) {
  //       b = idx;
  //       e = d.service.filter((f:any) => f.selected === true && f.locked == false);
  //     }
  //   })
  //   return { a: a, b: b, c: c, e: e == undefined ? e : e[0] };
  // }
  addCameraId(item: any, index: any, d: any) {
    // console.log(item, d)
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
  // checkLuong(item: any) {
  //   let d = item.subChannel;
  //   if (d)
  //     if (item.subChannel.hls.enable == 1 && item.output.hls.status == 1) {
  //       return 'hls';
  //     } else if (item.output.mjpeg.enable == 1 && item.output.mjpeg.status == 1)
  //       return 'mjpeg';
  //     else if (item.output.rtsp.enable == 1 && item.output.rtsp.status == 1)
  //       return 'rtsp';
  //     else
  //       return 'ws';
  // }
  addItemAll(item: any, d: any, index: any, dv: any) {
    // console.log(item);
    this.dataPlayer[index] = item;
    setTimeout(() => {
      this.addItem(item, index, d, dv);
    }, 200);
  }
  checkLiveLink(item: any) {
    // if (item.subChannel) {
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
    //onsole.log(this.model);
  }

  addItem(item: any, index: any, model: any, s: any) {
    console.log('this.playerConfig', this.playerConfig)
    if (this.isNewItem(item, index)) {
      if (this.playerConfig[index] === '') {
        this.playerConfig[index] = this.inputConfigCamera(item, index);
        this.dataPlayer[index] = item;
        this.ser.transferData('playersStatus', this.dataPlayer);
        if (this.ser.currentPlayingPreset != null) {
          console.log('một cam mới thêm vào preset đang chạy', this.ser.currentPlayingPreset)
          // this.autoSavePreset();
        }
      } else
        this.ser.showInfo("Layout đã có camera !");
    } else {
      this.ser.showInfo("Camera đã được thêm vào dashboard");
    }
    // }
    // else {
    //   this.ser.showInfo(optionsCam.infor);
    // }
  }
  // autoSavePreset() {
  //   let favlist: share_layoutConfigCam = new share_layoutConfigCam();
  //   favlist.Id = this.ser.currentPlayingPreset.Id;
  //   favlist.Name = this.ser.currentPlayingPreset.ten;
  //   favlist.dashboard = this.ser.currentPlayingPreset.dashboard;
  //   favlist.playerConfig = this.ser.currentPlayingPreset.playerConfig;
  //   favlist.cols = this.ser.currentPlayingPreset.cols;
  //   favlist.rows = this.ser.currentPlayingPreset.rows;
  //   this.ser.transferData('UpdateFavoriteLayout', favlist);
  // }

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
    // console.log('Kiểm tra luồng ', item);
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
    console.log('newItem', newItem, idx)
    let isNew = true;
    this.playerConfig.forEach((item: any) => {
      const idCam = this.getIdCamera(item.videoID);
      // console.log('idCam',idCam,item)
      if (isNew && idCam == newItem._id) {
        isNew = false;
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
    // console.log('rm player from layout');
    if (index > -1) {
      let tam = this.playerConfig[index];
      // this.ccid.listOfCurrentCCID.splice(this.ccid.listOfCurrentCCID.indexOf(tam), 1);
      // this.ccid.queueOfRestartingCCID[index] = '';

      this.stopliveCamera(index);
      this.playerConfig[index] = '';
      this.option[index] = '';
      this.dataPlayer.splice(index, 1);
      this.ser.transferData('playersStatus', this.playerConfig);
    }

    //kiểm tra xem có đang chạy preset nào ko, có thì auto update
    // if (this.ser.currentPlayingPreset != null) {
    //   try {
    //     this.api.createUpdateFavorite(this.ser.currentPlayingPreset.Id, this.ser.currentPlayingPreset.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols, this.options.maxRows, 1)
    //       .then(res => {
    //         if (res.code === 1) {
    //           this.ser.showSuccess('Cập nhật Preset thành công!');
    //           this.ser.transferData('UpdateFavoriteLayoutComplete', true);
    //         } else
    //           this.ser.showWarn('Cập nhật Preset không thành công!');
    //       })
    //   }
    //   catch (err) {
    //     console.log('Lỗi', err)
    //   }
    // }
  }
  stopliveCamera(index: number) {
    // if (this.listOfPlayersJS.length > 0) {
    //   this.listOfPlayersJS.forEach(player => {
    //     if (player['config'].videoID == this.playerConfig[index].videoID) {
    //       player.stopAndRemoveVideo();
    //     }
    //   })
    // }
  }
  removeAllCamera() {
    // if (this.listOfPlayersJS.length > 0) {
    //   this.listOfPlayersJS.forEach(player => {
    //     player.stopAndRemoveVideo();
    //   })

    // }
    // this.listOfPlayersJS.length = 0;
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
