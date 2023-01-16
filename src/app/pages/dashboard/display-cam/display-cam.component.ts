import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridsterItemComponentInterface, GridType } from 'angular-gridster2';
import '@cds/core/icon/register.js';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { CameraStatusEnum, Config_Cam, resize_scr, share_layoutConfigCam, spiner_sig, User } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
import { ToastrService } from 'ngx-toastr';
import { FloatingActionButton } from 'ng-floating-action-menu';
import { LayoutComponent } from 'src/app/utilities/modal/layout/layout.component';
import { AuthService } from 'src/app/services/auth.service';
import { DialogService } from 'src/app/services/dialog.service';
import { CamStatusManagerService } from 'src/app/services/cam-status-manager.service';
import { SequenceComponent } from 'src/app/utilities/modal/sequence/sequence.component';
import { SequenceAppComponent } from 'src/app/utilities/modal/sequence-app/sequence-app.component';
import { ConfirmComponent } from 'src/app/utilities/confirm/confirm.component';
import { IvmsplayerComponent } from 'src/app/utilities/ivmsplayer/ivmsplayer.component';
import { ClrDialogService } from 'clr-dialog';
import { RecursiveTreeNodeModel } from '@clr/angular/data/tree-view/models/recursive-tree-node.model';
import { IvmsplayerVideoJSComponent } from 'src/app/utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';
import { Router } from '@angular/router';
import { AppConfigService } from 'src/app/services/app-config.service';

//import {Ivms}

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
export class DisplayCamComponent implements AfterViewInit, OnInit, OnDestroy {
  //options: GridsterConfig;
  //@ViewChild(LayoutComponent) mymodal: LayoutComponent;
  @ViewChild('layoutModal') modal: LayoutComponent;
  @ViewChild(ConfirmComponent) modalfavList: ConfirmComponent;
  @ViewChild(SequenceComponent) modalSeq: SequenceComponent;
  @ViewChild(SequenceAppComponent) modalSeqApp: SequenceAppComponent;
  @ViewChildren(IvmsplayerComponent) listOfPlayers: QueryList<IvmsplayerComponent>;
  @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  // user: User = { firstName: "Joe", lastName: "Smith" };
  user: User = { firstName: "", lastName: "" };

  dashboard: Array<GridsterItem>;
  playerConfig: any = [];
  //default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  //downloadingFile: boolean = true;
  sig_resize: resize_scr;
  //camList: any = [];
  idx: any;
  box: any;
  option: any = [];
  data = [];
  timer = '';
  timeLeft: number;
  interval;
  time = true;
  config;
  buttons: Array<FloatingActionButton> = [
    {
      iconClass: 'ion-plus-round', // ion-social-github',
      label: 'Thêm các preset camera',
      onClick: function () {
        // this.mymodal.open(this.user);
        window.display_cam_global_this.modalHit();
      }
    },

    {
      iconClass: 'ion-clipboard',
      label: 'Quản lý các sequence camera',
      onClick: function () {
        window.display_cam_global_this.modalHitSequence();
      }
    },
    {
      iconClass: 'ion-loop',
      label: 'Thực hiện tuần tự sequence camera',
      onClick: function () {
        window.display_cam_global_this.modalHitSequenceApp();
      }
    }
  ];
  constructor(
    // private router: Router,
    private globalConfig: AppConfigService,
    private ser: ShareDataService,
    private toast: ToastrService,
    private auth: AuthService,
    private api: ApiService,
    private dialog: DialogService,
    private ccid: CamStatusManagerService,
    private _clrDialogService: ClrDialogService,
    private router: Router
  ) {



    this.config = {
      placment: 'br',
      effect: 'mfb-zoomin',
      label: 'Nút chính',
      iconClass: 'ion-plus-round',
      activeIconClass: 'ion-close-round',
      toggle: 'hover',
      // toggle: 'click',
      buttons: this.buttons
    };
    // this.options = {
    //   itemResizeCallback: this.itemResize.bind(this),
    //  // gridType: 'scrollHorizontal'
    // };


  }
  sharedData: share_layoutConfigCam = null;
  subscription: Subscription;
  // subscrption: Subscription;
  resize: resize_scr;
  sig: spiner_sig;
  lst: share_layoutConfigCam;
  camid: string;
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
      enabled: true
    },
    draggable: {
      enabled: true,
    },
    swap: true,
    pushItems: true,
    maxCols: this.col,
    maxRows: this.row,
    // compactType: 'none'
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

  public modalHit(): void {
    this.lst = new share_layoutConfigCam();
    this.lst.Id = '';
    this.lst.Name = '';
    this.lst.dashboard = [];
    this.lst.playerConfig = [];
    this.modalfavList.open(this.lst);
  }
  public modalHitSequence(): void {
    //this.modalSeq.open();
    this.openDialog();
  }
  public modalHitSequenceApp(): void {
    // this.modalSeqApp.open();
    this.openDialogSequence();
  }

  // arrLiveStreams: any = [
  //   'rtsp://admin:Shtcam@123@14.161.44.44:554/cam/realmonitor?channel=1&subtype=0',
  //   'rtsp://admin:Shtcam@123@14.161.44.44:554/cam/realmonitor?channel=3&subtype=0',
  //   'rtsp://admin:Shtcam@123@14.161.44.44:554/cam/realmonitor?channel=4&subtype=0',
  //   'rtsp://admin:Shtcam@123@14.161.44.44:554/cam/realmonitor?channel=6&subtype=0',
  //   'rtsp://admin:Shtcam@123@14.161.44.44:554/cam/realmonitor?channel=7&subtype=0'
  // ]

  ngOnInit() {
    if (this.globalConfig.isProd) {
      let checkIfThisIsPopup = false
      for (const [key, value] of Object.entries(localStorage)) {
        if (key.includes('popup')) {
          checkIfThisIsPopup = true; break;
        }
      }
      if (checkIfThisIsPopup)
        this.router.navigate(['/preset-popup'])

      window.display_cam_global_this = this;
      this.ccid.socketEventWithFilter.subscribe(data => {
        //  console.log('cam trả về : ' + data);
        // let t = '';
        // console.log(data['value'].cameraId + '-play-btn');
        // if (data['service'] === 'HLS')
        //   t = data['service'].hls['status'];
        // else
        //   t = data['value'].rtsp['status'];

        // if (t === '1' && data['service'] === 'HLS') {
        //   // let nodebtn = document.getElementsByClassName(data['value'].cameraId + '-play-btn');
        //   // console.log(nodebtn);
        //   this.listOfPlayers.forEach(player => {
        //     console.log(player['config'].videoID);
        //     if (data['value'].cameraId === player['config'].videoID) {
        //       player.restartPlayer();
        //       console.log('đã restart luồng : ' + player['config'].videoID + '-' + player['config'].url);
        //     }
        //   });
        // }
        // this.IvmsPlayer.restartPlayer();
      });
    }
    else {
      window.display_cam_global_this = this;
      this.ccid.socketEventWithFilter.subscribe(data => {
        //  console.log('cam trả về : ' + data);
        // let t = '';
        // console.log(data['value'].cameraId + '-play-btn');
        // if (data['service'] === 'HLS')
        //   t = data['service'].hls['status'];
        // else
        //   t = data['value'].rtsp['status'];

        // if (t === '1' && data['service'] === 'HLS') {
        //   // let nodebtn = document.getElementsByClassName(data['value'].cameraId + '-play-btn');
        //   // console.log(nodebtn);
        //   this.listOfPlayers.forEach(player => {
        //     console.log(player['config'].videoID);
        //     if (data['value'].cameraId === player['config'].videoID) {
        //       player.restartPlayer();
        //       console.log('đã restart luồng : ' + player['config'].videoID + '-' + player['config'].url);
        //     }
        //   });
        // }
        // this.IvmsPlayer.restartPlayer();
      });
    }
  }
  ngAfterViewInit() {
    //  console.log(`Current route: ${this.router.url}`);
    this.ReceiveData();
    this.ReceivePreset();
    this.GridDefault();
    this.GridResize();
    this.UpdateFavoriteLayout();
    this.DeleteFavoriteLayout();
    // this.refreshFullScreen();
    // console.log('abc');

    if (this.interval) {
      this.stopTimer();
    }
    this.box = this.grdCam.first.nativeElement;
    // this.option = 'hls';
  }
  refreshFullScreen() {
    this.subscription = this.ser.subscribe('fullScreen', d => {
      setTimeout(() => {
        this.refreshBtnResize(d);
      }, 100);

    })
  }
  onfullScreen(e: any) {
    //  console.log(e);
    // this.refreshBtnResize(e);
    //  setTimeout(() => {
    this.refreshBtnResize(e.id);
    // console.log(this.dashboard, this.playerConfig)
    //  }, 500);
  }
  openDialog() {
    const dialogRef = this._clrDialogService.open(SequenceComponent, { data: { content: 'abc' } });
    // Handle the dialog result
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      //console.log(this.dialogResult);
    });
  }
  openDialogSequence() {
    const dialogRef = this._clrDialogService.open(SequenceAppComponent, { data: { content: 'true' } });
    // Handle the dialog result
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log(this.dialogResult);
      // if (this.dialogResult) {
      //   this.openDialogSequence();
      // }
    });
  }
  DeleteFavoriteLayout() {
    this.subscription = this.ser.subscribe("DeleteFavoriteSuccess", msg => {
      if (msg) {
        this.GridDefault();
      }
    });
  }
  UpdateFavoriteLayout() {
    this.subscription = this.ser.subscribe("UpdateFavoriteLayout", msg => {
      if (msg !== null || msg !== undefined) {
        // console.log(msg)
        let data = msg;
        if (data.Name !== '') {
          this.saveFavorite(data);
        }
        else {
          this.toast.info('Tên layout không được để trống !', 'Thông báo', {
            tapToDismiss: true
          })
        }
      }
    });
  }
  async saveFavorite(favoritelist: any) {
    let id = '';
    let str = '';
    if (favoritelist.Id === '') {
      id = this.sharedData.Id + '_' + this.ser.convertViToEn(favoritelist.Name);
      str = 'Tạo mới ';
    }
    else {
      id = favoritelist.Id;
      str = 'Cập nhật ';
    }
    console.log(this.playerConfig, this.sharedData);
    try {
      const res = await this.api.createUpdateFavorite(id, favoritelist.Name, JSON.stringify(this.sharedData.dashboard), JSON.stringify(this.playerConfig), this.sharedData.cols, this.sharedData.rows, 1);
      //console.log(res);
      if (res.code === 1) {
        this.toast.success(str + 'thành công!', 'Thông báo', {
          tapToDismiss: true
        });
        //  this.trans_sig_pin(true);
        this.ser.transferData('UpdateFavoriteLayoutComplete', true);
      }
      else
        this.toast.info(str + 'không thành công!', 'Thông báo', {
          tapToDismiss: true
        });
    }
    catch (err) {
      this.toast.error('Lỗi :' + err, 'Thông báo', {
        tapToDismiss: true
      });
    }

  }
  ReceiveData() {
    this.subscription = this.ser.subscribe('Layout', msg => {
      //   console.log(msg);
      this.ccid.listOfCurrentCCID = [];
      this.ccid.queueOfRestartingCCID = [];
      this.sharedData = msg
      if (this.interval) {
        this.toast.info('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !', 'Thông báo', {
          tapToDismiss: true
        });
      } else {
        this.onClearPreset();
        //setTimeout(() => {
        this.GridData(this.sharedData);
        // }, 30);
        //  this.refreshBtnResize(this.sharedData.Id);
        //   console.log(this.sharedData);
      }

    });
  }
  ReceivePreset() {
    this.subscription = this.ser.subscribe("transferDataPreset", msg => {
      // console.log(msg);
      if (this.interval) {
        this.toast.info('Đang chạy tuần tự, vui lòng tắt thao tác này !', 'Thông báo', {
          tapToDismiss: true
        });
      } else {
        if (msg !== null) {
          if (msg['preset'].length > 0) {
            this.time = false;
            this.ser.transferData('transferTimer', true);
            setTimeout(() => {
              this.refresh_size();
            }, 300);
            this.startTimer(msg['time'], msg['preset']);
          }
          else {
            this.toast.info('Sequence không có Preset!', 'Thông báo');
            this.time = true;
            if (this.interval) {
              this.stopTimer();
            }
            return false;
          }
        }
      }
    });

  }
  startTimer(time: any, preset: any) {
    clearInterval(this.interval);
    this.interval = false;
    this.timeLeft = parseInt(time);
    let i = 0;
    this.onClearPreset();
    this.onShowPreset(preset[i]);
    i++;

    this.interval = setInterval(() => {
      if (this.timeLeft > 1) {
        this.timeLeft--;
      } else { //       this.timeLeft == 0
        if (i < preset.length) {
          this.timeLeft = parseInt(time);
          this.onClearPreset();
          this.onShowPreset(preset[i]);
          i++;
          if (i > preset.length - 1)
            i = 0;
        }
      }
    }, 1000);
  }
  stopTimer() {
    clearInterval(this.interval);
    this.interval = false;
    this.onClearPreset();
    this.GridDefault();
    this.ser.transferData('transferTimer', false);
    this.refresh_size();
    this.time = true;
  }
  pauseTimer() {
    clearInterval(this.interval);
  }
  onCustomConfirm() {
    // console.log('abc')
    this.dialog.confirm({
      title: 'Delete item',
      content: 'Are you sure you want to delete this <b>item</b>? The operation cannot be reverted',
      acceptText: 'Delete',
      acceptType: 'warning',
      iconShape: null,
    });
  }
  GridResize() {
    this.subscription = this.ser.subscribe('resizeSignalLive', d => {
      //   console.log(d);
      if (d) {
        setTimeout(() => {
          this.refresh_size();
        }, 300);
      }
    })

  }
  refresh_size() {
    if (this.options.api)
      this.options.api.resize();
    this.changedOptions();
  }
  GridDefault() {
    if (this.interval) {
      this.toast.info('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !', 'Thông báo', {
        tapToDismiss: true
      });
    } else {
      //console.log('abc')
      this.options.maxCols = 2;
      this.options.maxRows = 2;
      this.dashboard = [
        { cols: 1, rows: 1, y: 0, x: 0, id: 0 },
        { cols: 1, rows: 1, y: 0, x: 1, id: 1 },
        { cols: 1, rows: 1, y: 1, x: 0, id: 2 },
        { cols: 1, rows: 1, y: 1, x: 1, id: 3 }
      ];

      this.playerConfig = Array(this.dashboard.length).fill('');
      this.model = Array(this.dashboard.length).fill('');
      this.dataPlayer = Array(this.dashboard.length).fill('');
      this.option = Array(this.dashboard.length).fill('');
      this.modeHLS = Array(this.dashboard.length).fill('');
      this.luong = Array(this.dashboard.length).fill('');
      this.opt = Array(this.dashboard.length).fill('');
      this.statusLuong = Array(this.dashboard.length).fill('');
      this.ser.transferData('Live', true);
      this.changedOptions();
      // console.log(this.dashboard)
    }
  }
  GridData(datashare: share_layoutConfigCam) {
    console.log(datashare);
    //   this.addCCID(datashare.playerConfig);
    // console.log(this.ccid.listOfCurrentCCID);
    this.playerConfig = [];
    return new Promise((resolve, reject) => {
      try {
        this.options.maxCols = datashare.cols;
        this.options.maxRows = datashare.rows;
        this.dashboard = Array.from(datashare.dashboard);
        // console.log(this.dashboard)
        for (let i = 0; i < this.dashboard.length; i++) {
          if (!('id' in this.dashboard[i]))
            this.dashboard[i].id = i;
        }
        this.playerConfig = Array(datashare.dashboard.length).fill('');
        this.model = Array(this.dashboard.length).fill('');
        this.dataPlayer = Array(this.dashboard.length).fill('');
        this.option = Array(this.dashboard.length).fill('');
        this.modeHLS = Array(this.dashboard.length).fill('');
        this.luong = Array(this.dashboard.length).fill('');
        this.opt = Array(this.dashboard.length).fill('');
        this.statusLuong = Array(this.dashboard.length).fill('');
        // }
        this.changedOptions();
        // if (this.chkItemArrEmpty(datashare.playerConfig)) {
        // setTimeout(() => {
        //     console.log(datashare.playerConfig);
        for (let j = 0; j < datashare.playerConfig.length; j++) {
          this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
            this.luong[j] = data.subChannel ? true : false;
            this.statusLuong[j] = this.luong[j] == true ? 'phu' : 'chinh';
            //   console.log('value', data);
            this.dataPlayer[j] = data;
            let resultCheck = this.checkLiveLink(data);
            this.option[j] = resultCheck;
            this.statusModel[j] = resultCheck;
            if (resultCheck == 'hls')
              this.modeHLS[j] = this.checkMode('hls', data);
            else
              this.modeHLS[j] = resultCheck;
            // console.log(this.modeHLS);
            this.addItemAll(data, this.option[j], j);
            this.ccid.listOfCurrentCCID.push(data.cameraId);
          })
          this.ccid.listOfCurrentCCID.push(datashare.playerConfig[j].videoID);
          setTimeout(() => {
            this.refreshBtnResize(datashare.playerConfig[j].videoID);
          }, 200);
        }
        resolve(true);
      } catch (error) {
        console.log(error);
        reject(false);
        // resolve(true);
      }
      //   console.log(this.playerConfig, datashare.playerConfig);
    })
  }
  async getCameraById(Id: string) {
    try {
      const res = await this.api.getCameraById(Id)
      //    console.log(res);
      if (res.code === 1) {
        return this.cameraArr = res.data;
      }

    }
    catch (err) {
      console.log(err);
    }

  }
  chkItemArrEmpty(arr): boolean {
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== '')
        return true;
    }
    // console.log(arr)
    return false;

  }
  addCCID(config: any) {
    config.forEach(id => {
      this.ccid.listOfCurrentCCID.push(id.videoID);
    })
  }
  onClearPreset() {
    this.ccid.listOfCurrentCCID = [];
    this.ccid.queueOfRestartingCCID = [];
    this.options.maxCols = 0;
    this.options.maxRows = 0;
    this.dashboard = [];
    this.playerConfig = [];

    this.changedOptions();
    // console.log(this.ccid.listOfCurrentCCID, this.ccid.queueOfRestartingCCID);
  }
  onShowPreset(datashare: share_layoutConfigCam) {
    this.playerConfig = [];
    this.ccid.listOfCurrentCCID = [];
    this.ccid.queueOfRestartingCCID = [];
    this.options.maxCols = datashare.cols;
    this.options.maxRows = datashare.rows;
    this.dashboard = datashare.dashboard;
    this.playerConfig = Array(datashare.dashboard.length).fill('');
    this.model = Array(this.dashboard.length).fill('');
    this.dataPlayer = Array(this.dashboard.length).fill('');
    this.option = Array(this.dashboard.length).fill('');
    this.modeHLS = Array(this.dashboard.length).fill('');
    this.luong = Array(this.dashboard.length).fill('');
    this.opt = Array(this.dashboard.length).fill('');
    this.statusLuong = Array(this.dashboard.length).fill('');

    // console.log(datashare)
    for (let j = 0; j < datashare.playerConfig.length; j++) {
      this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
        this.luong[j] = data.subChannel ? true : false;
        this.statusLuong[j] = this.luong[j] == true ? 'phu' : 'chinh';
        //   console.log('value', data);
        this.dataPlayer[j] = data;
        let resultCheck = this.checkLiveLink(data);
        this.option[j] = resultCheck;
        this.statusModel[j] = resultCheck;
        if (resultCheck == 'hls')
          this.modeHLS[j] = this.checkMode('hls', data);
        else
          this.modeHLS[j] = resultCheck;
        // console.log(this.modeHLS);
        this.addItemAll(data, this.option[j], j);
        this.ccid.listOfCurrentCCID.push(data.cameraId);
      })
      setTimeout(() => {
        this.refreshBtnResize(datashare.playerConfig[j].videoID);
      }, 300);
    }

    this.changedOptions();

  }
  isOverflowing(el) {
    return (el.offsetWidth < el.scrollWidth);
  }
  open_dialog() {
    this.modal.open(this.user);
    //  console.log(this.user);
  }
  saveLayout(ten: string): any {
    let infor: any = this.auth.userInfo.userData;  //: userInformation = new userInformation;
    let cam: any = this.sharedData;
    let d: any;
    let tam: boolean = false;
    // console.log(cam);
    // this.data.push(this.sharedData.layoutConfigCam);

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
          // d = JSON.stringify(infor);
          this.save_layout(infor);
          //console.log(obj);
        }
        else {
          this.toast.info('Layout đã có trong danh sách', 'Thông báo', {
            tapToDismiss: true
          })
        }

        /*
        Login xong --> lưu lại object user từ api.
        Khi update user --> cop userInfo ra biến tạm, điều chỉnh lại theo field của api update user. Sau đó stringtify chỉ porperty Userdata của userinfo.
        Gọi api update user bằng biến tạm, ko dùng userinfo gốc.
        */


      } else {
        //  console.log(prev_userData);
        infor = { "data": this.data };
        this.save_layout(infor);
      }
    } else {
      this.toast.info('Chưa chọn Camera Layout ! ', 'Thông báo', {
        // timeOut: 3000,
        tapToDismiss: true
      })
    }

  }
  async save_layout(newUserData: any) {
    try {
      const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;
      const res = await this.api.createOrUpdateUser(userId, name, phoneNumber, email, orgId, roleIds, birthday, JSON.stringify(newUserData), status);
      //  console.log(res.code, res.msg);
      if (res.code === 1) {
        this.auth.replaceUserDataInCache(newUserData);
        this.toast.success('Tạo Layout mới thành công!', 'Thông báo', {
          tapToDismiss: true
        });
        this.get_userData();
        // setTimeout(() => {
        //   this.trans_sig_pin(true);
        // }, 1000);
      }
      else {
        this.toast.info('Không tạo được layout !', 'Thông báo', {
          tapToDismiss: true
        });
      }


      //this.refreshSerrList();
    } catch (err) {
      // console.log('Lỗi hệ thống')
      //  this.toastrService.danger(err['error'], 'Thông báo', { duration: this.duration + 2000 })
      this.toast.error('Lỗi :' + err, 'Lỗi', {
        tapToDismiss: true
      });
    }


  }
  private async get_userData() {

    // const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;
    try {
      //  const username = this.auth.userInfo.userId;
      const res = await this.api.getUserByUsername(this.auth.userInfo.userId);
      if (res.code === 1) {
        this.auth.replaceUserDataInCache(res.data.userData);
        this.trans_sig_pin(true);
      } else {
        // this.auth.replaceUserDataInCache(, JSON.stringify(chuoi), status);
        this.toast.info('Không tải được user !', 'Thông báo', {
          tapToDismiss: true
        });
      }

    } catch (err) {
      this.toast.error('Lỗi :' + err, 'Lỗi', {
        tapToDismiss: true
      });
    }
  }
  private trans_sig_pin(sig: boolean) {
    let new_sig = new spiner_sig();
    new_sig.signal = sig;
    this.ser.changeSig(new_sig);

  }
  changedOptions() {
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }
  result(event: any) {
    this.data = event.value;
    // console.log(this.data);
  }
  checkValues(values: number) {
    //const result = false;
    // console.log(values);
    if (this.playerConfig.length > values)
      return true;
    else
      return false;

    // return result;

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
  layoutmodalHit(element) {
    console.log(element);
  }
  changeMode(e, idx) {
    //  console.log(e.target.value, idx);
    switch (e.target.value) {
      case 'rtsp':
        this.runPlayerMode('rtsp', idx, this.dataPlayer[idx]);
        break;
      case 'mjpeg':
        this.runPlayerMode('mjpeg', idx, this.dataPlayer[idx]);
        break;
      case 'hls':
        this.runPlayerMode('hls', idx, this.dataPlayer[idx]);
        break;
    }
    //  console.log(this.dataPlayer)
  }
  runPlayerMode(s: string, idx, data) {
    // let tam: any = this.dataPlayer;
    //console.log(this.dataPlayer);
    this.rmClick(idx);
    // console.log('tam: ' + tam);
    setTimeout(() => {
      this.addItemAll(data, s, idx);
    }, 200);


  }
  isMode(m: any, index) {
    // console.log(m)
    if (m === 'hls') {
      if (this.modeHLS[index] === 'H264')
        return true;
      else
        return false;
    } else if (m === 'mjpeg')
      return false;
    else if (m === 'rtsp')
      return false;
  }
  checkMode(mode, d: any) {
    //  console.log(mode, d)
    let tam = '';
    switch (mode) {
      case 'hls':
        if (d.output.hls.enable === 1 && d.output.hls.status === 1) {
          tam = d.output.hls.config.codec;
        }
        break;
      // case 'mjpeg':
      //   if (d.output.mjpeg.enable === 1 && d.output.mjpeg.status === 1 && d.output.mjpeg.link !== '') {
      //     tam = d.output.mjpeg.link
      //   }
      //   break;
    }
    return tam;

  }
  drop(ev, target) {
    ev.preventDefault();
    if (this.interval) {
      this.toast.info('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !', 'Thông báo', {
        tapToDismiss: true
      });
    } else {
      var item = JSON.parse(ev.dataTransfer.getData("item"));
      console.log(item);
      let resultCheck = this.checkLiveLink(item);
      if (resultCheck === 'not') {
        this.toast.info('Camera chưa kích hoạt!');
        return;
      } else {
        this.luong[target.idx] = item.subChannel ? true : false;
        this.statusLuong[target.idx] = this.luong[target.idx] == true ? 'phu' : 'chinh';
        this.dataPlayer[target.idx] = item;


        // if (item.output.hls.enable && item.output.hls.status == CameraStatusEnum.running) {
        setTimeout(() => {
          // this.option = 'hls'
          this.option[target.idx] = resultCheck;
          this.statusModel[target.idx] = resultCheck;
          this.modeluong = '1';
          if (resultCheck == 'hls')
            this.modeHLS[target.idx] = this.checkMode('hls', item);
          else
            this.modeHLS[target.idx] = resultCheck;
          // console.log(this.modeHLS);
          this.addItemAll(item, this.option[target.idx], target.idx);
          this.ccid.listOfCurrentCCID.push(item.cameraId);
        }, 100);
        this.refreshBtnResize(item.cameraId);


      }

    }

  }
  checkLuong(item: any) {
    let d = item.subChannel;
    if (d)
      if (item.subChannel.hls.enable == 1 && item.output.hls.status == 1) {
        return 'hls';
      } else if (item.output.mjpeg.enable == 1 && item.output.mjpeg.status == 1)
        return 'mjpeg';
      else if (item.output.rtsp.enable == 1 && item.output.rtsp.status == 1)
        return 'rtsp';
      else
        return 'ws';
  }
  addItemAll(item, d, index) {
    //console.log(this.statusModel);
    this.option[index] = d;
    this.statusModel[index] = d;
    if (d === 'hls')
      this.modeHLS[index] = this.checkMode('hls', item);
    else
      this.modeHLS[index] = d;

    // console.log(this.option, this.statusModel, this.modeHLS);
    this.dataPlayer[index] = item;
    this.checkModel(item, index);
    this.addItem(item, index, d);
  }
  checkLiveLink(item: any) {
    // if (item.subChannel) {
    if (item.subChannel && item.subChannel.output.hls.status == 1)
      return 'hls';
    else if (item.output.hls.enable == 1 && item.output.hls.status == 1) {
      return 'hls';
    } else if (item.output.mjpeg.enable == 1 && item.output.mjpeg.status == 1)
      return 'mjpeg';
    else if (item.output.rtsp.enable == 1 && item.output.rtsp.status == 1)
      return 'rtsp';
    else if (item.output.ws.enable == 1 && item.output.ws.status == 1)
      return 'ws';
    else {
      // this.toast.info('Camera chưa kích hoạt!');
      return 'not';
    }

  }
  checkModel(item: any, index: number) {
    let tam: any = [];
    let hls, rtsp, mjpeg: any;
    tam = item.output;
    //for(let i=0; i < tam.length)
    hls = tam.hls.enable == 1 ? true : false; //this.isHls(index,item);
    rtsp = tam.rtsp.enable == 1 ? true : false; // this.isRtsp(index,item);
    mjpeg = tam.mjpeg.enable == 1 ? true : false;//this.isMjpeg(index,item);
    this.model[index] = { hls: hls, rtsp: rtsp, mjpeg: mjpeg };

  }
  isHls(idx: any) {
    return this.model[idx].hls;
  }
  isRtsp(idx: any) {
    return this.model[idx].rtsp;
  }
  isMjpeg(idx: any) {
    return this.model[idx].mjpeg;
  }
  isServiceAvailable(service, idx) {
    //  console.log(this.dataPlayer, idx)
    return true
    // return this.dataPlayer[idx].ouput[service].enable;
  }
  addItem(item, index, model) {
    //   console.log('luong:' + this.luong[index], this.modeluong);
    let url_link: string = '';
    let codec: string = '';
    let luongCamera: string = '';
    // if(this.luong[index]== false){
    switch (model) {
      case 'hls':
        if (this.modeluong === '1') {
          if (this.luong[index]) {
            luongCamera = 'phu';
            if (item.subChannel.output.hls.status == 1) {
              url_link = item.subChannel.output.hls.link;
              codec = item.subChannel.output.hls.config.codec;
            } else {
              this.ser.showInfo("Luồng phụ camera: " + item.cameraId + " chưa tốt, chọn luồng khác!");
              // return;
            }
          } else {
            luongCamera = 'chinh';
            this.dichvu = '0';
            if (item.output.hls.status == 1) {
              url_link = item.output.hls.link;
              codec = item.output.hls.config.codec;
            }
          }
        }
        else {
          luongCamera = 'chinh';
          this.dichvu = '0';
          if (item.output.hls.status == 1) {
            url_link = item.output.hls.link;
            codec = item.output.hls.config.codec;
          }
          else {
            this.ser.showInfo("Luồng chính : " + item.cameraId + "  chưa tốt, chọn luồng hoặc dịch vụ khác!");
            // return;
          }

        }
        break;
      case 'rtsp':
        luongCamera = 'chinh';
        if (item.output.rtsp.status == 1) {
          url_link = item.output.rtsp.link;
          codec = item.output.rtsp.config.codec;
        }
        else {
          this.ser.showInfo("Rtsp camera: " + item.cameraId + " chưa tốt, chọn dịch vụ khác!");
          // return;
        }
        break;
      case 'mjpeg':
        luongCamera = 'chinh';
        if (item.output.mjpeg.status == 1) {
          url_link = item.output.mjpeg.link;
          codec = '';
        }
        else
          this.ser.showInfo("Mjpeg camera: " + item.cameraId + " chưa tốt, chọn dịch vụ khác!");
        break;
    }

    if (this.isNewItem(item) === true) {
      if (this.playerConfig[index] === '') {
        this.playerConfig[index] = {
          url: url_link,
          videoID: item.cameraId,      //api/cameras/all?orgId=superorg
          videoName: item.cameraId,    //api/cameras/all?orgId=superorg
          isPlayback: false,  //false
          autoPlay: true,    //false
          autoRestart: false, //false
          service: this.option[index] ? this.option[index].toUpperCase() : '',      //hls
          isPTZ: false,
          codec: codec,
          restream: luongCamera,
        };
        // console.log(this.dataPlayer);
        this.ser.transferData('playersStatus', this.dataPlayer);
        //  so--;
      } else
        this.toast.info("Layout đã có camera !", 'Thông báo', {
          tapToDismiss: true
        });

    } else {
      this.toast.info("Camera đã được thêm vào dashboard", 'Thông báo', {
        tapToDismiss: true
      });
    }


  }
  isNewItem(newItem): boolean {
    let isNew = true;
    this.playerConfig.forEach((item: any) => {
      if (isNew == true && item.videoID == newItem.cameraId) {
        isNew = false;
      }
    });
    return isNew;
  }
  allowDrop(ev, idx) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy"
    this.idx = '';
    // console.log(index);
    this.idx = idx;
    // console.log(idx)
  }
  allow_Drop(ev) {
    ev.preventDefault();
    // console.log(idx)
  }
  ListOutHover(index) {

  }
  trackBy(index: number, item: GridsterItem) {
    // console.log(item);
    return item.id;
  }
  rmClick(index) {
    // console.log(this.playerConfig);
    if (index > -1) {
      let tam = this.playerConfig[index];
      this.ccid.listOfCurrentCCID.splice(this.ccid.listOfCurrentCCID.indexOf(tam), 1);
      this.ccid.queueOfRestartingCCID[index] = '';
      this.playerConfig[index] = '';
      this.dataPlayer[index] = '';
      this.model[index] = '';
      this.statusModel[index] = '';
      this.ser.transferData('playersStatus', this.dataPlayer);
    }
    //   console.log(this.dataPlayer);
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
    }, 400);
  }

  stopVideoPlayer() {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      this.listOfPlayers.forEach(player => {
        this.playerConfig.forEach((d, idx) => {
          if (player['config'].videoID === d.videoID) {
            player.pauseVideo();
            this.rmClick(idx);
          }
        })
      });

    }
  }
  stopVideoPlayerJS() {
    if (this.chkItemArrEmpty(this.playerConfig)) {
      this.listOfPlayersJS.forEach(player => {
        this.playerConfig.forEach((d, idx) => {
          if (player['config'].videoID === d.videoID) {
            player.pauseVideo();
            this.rmClick(idx);
          }
        })
      });

    }
  }
  changeStream(e, id) {
    console.log(e.target.value, id);
    switch (e.target.value) {
      case 'chinh':
        return this.runPlayerLuong('hls', id, this.dataPlayer[id]);
      case 'phu':
        return this.runPlayerLuong('hls', id, this.dataPlayer[id]);
    }
  }
  onEventLuong(e, id) {
    console.log(e, id);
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
  isChinh(id) {
    return true
  }
  isPhu(id) {
    return true;
  }
  runPlayerLuong(s: string, idx, data) {
    this.rmClick(idx);
    setTimeout(() => {
      this.addItemAllLuong(data, s, idx);
    }, 200);
  }
  addItemAllLuong(item, d, index) {
    this.option[index] = d;
    this.statusModel[index] = d;
    if (d == 'hls')
      this.modeHLS[index] = this.checkMode('hls', item);
    else
      this.modeHLS[index] = d;

    // console.log(this.modeHLS[index])
    this.dataPlayer[index] = item;
    this.checkModel(item, index);
    this.addItem(item, index, d);
  }
  onEventDichVu(e, id) {
    //   console.log(this.dichvu, this.model);
    switch (e) {
      case 'rtsp':
        this.runPlayerMode('rtsp', id, this.dataPlayer[id]);
        this.dichvu = '1';
        break;
      case 'mjpeg':
        this.runPlayerMode('mjpeg', id, this.dataPlayer[id]);
        this.dichvu = '2';
        break;
      case 'hls':
        this.runPlayerMode('hls', id, this.dataPlayer[id]);
        this.dichvu = '0';
        break;
    }
  }
}
