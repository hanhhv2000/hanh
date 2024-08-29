import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { GridsterConfig, GridsterItem, GridType } from 'angular-gridster2';
import '@cds/core/icon/register.js';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { Config_Cam, resize_scr, share_layoutConfigCam, spiner_sig, User } from '../../share-data';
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
import { IvmsplayerVideoJSComponent } from 'src/app/utilities/ivmsplayer_videojs/ivmsplayer_videojs.component';
import { AppConfigService } from 'src/app/services/app-config.service';
import { browserRefresh } from '../../login/login.component';
import { GeneralService } from 'src/app/services/general.service';
import { QrCodeComponent } from '../dialogs/qr-code/qr-code.component';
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
  @ViewChild('layoutModal') modal: LayoutComponent;
  @ViewChild(ConfirmComponent) modalfavList: ConfirmComponent;
  @ViewChild(SequenceComponent) modalSeq: SequenceComponent;
  @ViewChild(SequenceAppComponent) modalSeqApp: SequenceAppComponent;
  @ViewChildren(IvmsplayerComponent) listOfPlayers: QueryList<IvmsplayerComponent>;
  @ViewChildren(IvmsplayerVideoJSComponent) listOfPlayersJS: QueryList<IvmsplayerVideoJSComponent>;
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  user: User = { firstName: "", lastName: "" };
  public browserRefresh: boolean;
  dashboard: Array<GridsterItem>;
  playerConfig: any = [];
  //default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  sig_resize: resize_scr;
  idx: any;
  box: any;
  option: any = [];
  data = [];
  timer = '';
  timeLeft: number;
  interval;
  time = true;
  config;
  buttons: Array<FloatingActionButton> = []
  //   {
  //     iconClass: 'ion-plus-round', // ion-social-github',
  //     label: 'Thêm các preset camera',
  //     onClick: function () {
  //       window.display_cam_global_this.modalHit();
  //     }
  //   },
  //   {
  //     iconClass: 'ion-clipboard',
  //     label: 'Quản lý các sequence camera',
  //     onClick: function () {
  //       window.display_cam_global_this.modalHitSequence();
  //     }
  //   },
  //   {
  //     iconClass: 'ion-loop',
  //     label: 'Thực hiện tuần tự sequence camera',
  //     onClick: function () {
  //       window.display_cam_global_this.modalHitSequenceApp();
  //     }
  //   }
  // ];
  constructor(
    private globalConfig: AppConfigService,
    private ser: ShareDataService,
    private toast: ToastrService,
    private auth: AuthService,
    private api: ApiService,
    private dialog: DialogService,
    private ccid: CamStatusManagerService,
    private _clrDialogService: ClrDialogService,
    private linkMjpeg: GeneralService
  ) {

    // this.config = {
    //   placment: 'br',
    //   effect: 'mfb-zoomin',
    //   label: 'Nút chính',
    //   iconClass: 'ion-plus-round',
    //   activeIconClass: 'ion-close-round',
    //   toggle: 'hover',
    //   buttons: this.buttons
    // };
  }
  sharedData: share_layoutConfigCam;
  subscription: Subscription[] = [];
  resize: resize_scr;
  sig: spiner_sig;
  lst: share_layoutConfigCam;
  camid: string;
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
  dichvu: string;
  modeluong: string;
  spinnerVisible: boolean = false;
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
  cutDashboard: any = {
    Id: "botleft_1_5",
    Name: "Bottom Left Corner",
    cols: 3,
    rows: 3,
    dashboard: [{
    }
    ]
  }

  // public modalHit(): void {
  //   this.lst = new share_layoutConfigCam();
  //   this.lst.Id = '';
  //   this.lst.Name = '';
  //   this.lst.dashboard = [];
  //   this.lst.playerConfig = [];
  //   this.modalfavList.open(this.lst);

  // }
  // public modalHitSequence(): void {
  //   this.openDialog();
  // }
  // public modalHitSequenceApp(): void {
  //   this.openDialogSequence();
  // }


  ngOnInit() {
    // window.display_cam_global_this = this;
    // this.browserRefresh = browserRefresh;
    // console.log('dis', this.browserRefresh)
  }
  ngAfterViewInit() {
    // console.log('Current route:,');
    this.ReceiveData();
    this.ReceivePreset();
    this.GridDefault();
    this.GridResize();
    this.UpdateFavoriteLayout();
    this.DeleteFavoriteLayout();
    this.ser.transferData('playersStatus', '');
    if (this.interval) {
      this.stopTimer();
    }
    // this.ser.transferData('live', true);
    this.box = this.grdCam.first.nativeElement;
  }
  refreshFullScreen() {
    this.subscription.push(this.ser.subscribe('fullScreen', d => {
      setTimeout(() => {
        this.refreshBtnResize(d);
        this.listOfPlayersJS.forEach(player => {
          player.resetZoom();
        })
      }, 400);
    }))
  }
  onfullScreen(e: any) {
    setTimeout(() => {
      this.refreshBtnResize(e.id);
      this.listOfPlayersJS.forEach(player => {
        player.resetZoom();
      })
      // console.log(this.dashboard, this.playerConfig)
    }, 400);
  }
  // openDialogchung() {
  //   const dialogRef = this._clrDialogService.open(ConfirmComponent, { data: { content: 'abc' } });
  //   // Handle the dialog result
  //   dialogRef.afterClosed().subscribe(result => {
  //     this.dialogResult = result;
  //     //console.log(this.dialogResult);
  //   });
  // }
  // openDialog() {
  //   const dialogRef = this._clrDialogService.open(SequenceComponent, { data: { content: 'abc' } });
  //   // Handle the dialog result
  //   dialogRef.afterClosed().subscribe(result => {
  //     this.dialogResult = result;
  //     console.log('result', this.dialogResult);
  //   });
  // }
  // openDialogSequence() {
  //   const dialogRef = this._clrDialogService.open(SequenceAppComponent, { data: { content: 'true' } });
  //   // Handle the dialog result
  //   dialogRef.afterClosed().subscribe(result => {
  //     this.dialogResult = result;
  //     console.log(this.dialogResult);
  //     // if (this.dialogResult) {
  //     //   this.openDialogSequence();
  //     // }
  //   });
  // }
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
        console.log('Layout :', data);
        this.saveFavorite(data);
      }
    }));
  }
  async saveFavorite(favoritelist: any) {
    this.spinnerVisible = true;
    //  console.log('dataSave ', this.playerConfig);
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
      console.log('Case update favorite', favoritelist)
      isUpdate = true;
    }
    try {
      let res = null;
      if (!isUpdate)
        //Tạo mới
        res = await this.api.createUpdateFavorite(id, favoritelist.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols, this.options.maxRows, 1);
      else if (isUpdate && this.ser.currentPlayingPreset != null)
        //Cập nhật tự động
        res = await this.api.createUpdateFavorite(id, this.ser.currentPlayingPreset.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols, this.options.maxRows, 1);
      else
        //Đổi tên
        res = await this.api.createUpdateFavorite(id, favoritelist.Name, JSON.stringify(favoritelist.dashboard), JSON.stringify(favoritelist.playerConfig), favoritelist.cols, favoritelist.rows, 1);
      //  console.log(res);
      if (res.code === 1) {
        this.ser.showSuccess(str + 'thành công!');
        this.ser.transferData('UpdateFavoriteLayoutComplete', true);
      }

    }
    catch (err) {
      this.ser.showError('Lỗi : ' + err);
      this.spinnerVisible = false;
    }
    this.spinnerVisible = false;
  }
  ReceiveData() {
    this.subscription.push(this.ser.subscribe('Layout', msg => {
      this.sharedData = msg;
      //   console.log('shared', this.sharedData);
      if (this.interval) {
        this.toast.info('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !', 'Thông báo', {
          tapToDismiss: true
        });
      } else {
        this.onClearPreset();
        //setTimeout(() => {
        this.GridData(this.sharedData);
      }
    }));
  }
  ReceivePreset() {
    this.subscription.push(this.ser.subscribe("transferDataPreset", msg => {
      console.log('msg', msg);
      if (this.interval) {
        this.toast.info('Đang chạy tuần tự, vui lòng tắt thao tác này !', 'Thông báo', {
          tapToDismiss: true
        });
      } else {
        if (msg !== null) {
          if (msg.preset.length > 0) {
            this.time = false;
            this.ser.transferData('transferTimer', true);
            setTimeout(() => {
              this.refresh_size();
            }, 300);
            this.startTimer(msg.time, msg.preset);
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
    }));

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
    setTimeout(() => {
      this.refresh_size();
    }, 300);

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
    this.subscription.push(this.ser.subscribe('resizeSignalLive', d => {
      console.log(d);
      if (d) {
        setTimeout(() => {
          this.refresh_size();

        }, 500);
      }
    }))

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
      // this.ser.transferData('Live', true);
      this.ser.transferData('loadDisplaycam', true);
      this.changedOptions();
      this.ser.transferData('statusT', false);
    }
  }
  GridData(datashare: share_layoutConfigCam) {
    this.playerConfig = [];
    //  console.log('data', datashare);
    let tam;
    return new Promise((resolve, reject) => {
      try {
        this.options.maxCols = datashare.cols;
        this.options.maxRows = datashare.rows;
        this.dashboard = Array.from(datashare.dashboard);
        //  console.log(datashare)
        for (let i = 0; i < this.dashboard.length; i++) {
          if (!('id' in this.dashboard[i]))
            this.dashboard[i].id = i;
        }
        this.playerConfig = Array(datashare.dashboard.length).fill('');
        this.option = Array(this.dashboard.length).fill('');
        this.modeHLS = Array(this.dashboard.length).fill('');
        this.changedOptions();
        for (let j = 0; j < datashare.playerConfig.length; j++) {
          if (datashare.playerConfig[j] !== '') {
            // console.log(datashare.playerConfig[j].videoID);
            this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
              this.option[j] = datashare.playerConfig[j].isTrueOut.dichvu;
              let resultCheck = datashare.playerConfig[j].isTrueOut.dichvu;// == 'HLS' ? 'hls' : datashare.playerConfig[j].service//this.checkLiveLink(data);
              if (resultCheck == 'hls')
                this.modeHLS[j] = this.checkMode('hls', datashare.playerConfig[j]);
              else
                this.modeHLS[j] = resultCheck;
              data.forEach(m => {
                m.profileList.forEach(n => {
                  tam = n.output.filter(k => {
                    const key = Object.keys(k);
                    if (k[`${key[0]}`].outputID == datashare.playerConfig[j].isTrueOut.outputID)
                      return true;
                    else
                      return false;
                    // }

                  })
                })
              })
              //    console.log(tam);
              if (tam && data[0].run_status == '2') {
                this.playerConfig[j] = datashare.playerConfig[j];
              }
            })
            setTimeout(() => {
              this.refreshBtnResize(datashare.playerConfig[j].videoID);
            }, 500);
          }
        }
        resolve(true);
      } catch (error) {
        console.log(error);
        reject(false);
        // resolve(true);
      }
    })
  }
  async getCameraById(Id: string) {
    try {
      const res = await this.api.getCameraBy_Id(Id)
      // console.log('res', res);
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
    let tam;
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
        data.forEach(m => {
          m.profileList.forEach(n => {
            // if(n.ProfileID ==datashare.playerConfig[j].isTrueOut. )
            tam = n.output.filter(k => {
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
      setTimeout(() => {
        this.refreshBtnResize(datashare.playerConfig[j].videoID);
      }, 400);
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
      }
      else {
        this.toast.info('Không tạo được layout !', 'Thông báo', {
          tapToDismiss: true
        });
      }
    } catch (err) {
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
      // this.ccid.socketEventWithFilter.unsubscribe();
    } catch (error) {
    }
  }
  layoutmodalHit(element) {
    console.log(element);
  }
  runPlayerMode(s: string, idx, data) {
    this.rmClick(idx);
    // console.log('data', data)
    setTimeout(() => {
      this.addCameraId(data, idx, s);
    }, 200);

  }
  isMode(m: any, index) {
    if (m === 'hls') {
      if (this.modeHLS[index] === 'H264')
        return true;
      else
        return false;
    }
    else
      return false;
  }
  checkMode(mode, d: any) {
    let tam = '';
    switch (mode) {
      case 'hls':
        tam = d.codec;
        break;
    }
    return tam;

  }
  drop(ev, target) {
    ev.preventDefault();
    if (this.interval) {
      this.ser.showInfo('Đang chạy tuần tự, để thực hiện việc này vui lòng tắt chạy tuần tự !');
    } else {
      var item = JSON.parse(ev.dataTransfer.getData("item"));
      console.log('An item has been dropped', item)
      const t = this.selectedService(item);
      // console.log(t)
      if (t.e !== undefined)
        // this.dichvu = '0'; //dịch vụ HLS
        this.addCameraId(item, target.idx, t);
      else
        this.ser.showWarn('Chưa chọn thông tin output!')

    }
  }
  selectedService(s: any) {
    let a: number;
    let b: number;
    let c: string;
    let e: any;
    s.input.forEach((d, idx) => {
      a = d.service.findIndex(e => e.selected === true && e.locked == false);
      if (a > -1) {
        b = idx;
        e = d.service.filter(f => f.selected === true && f.locked == false);
      }
    })
    return { a: a, b: b, c: c, e: e == undefined ? e : e[0] };
  }
  addCameraId(item, index, d) {
    this.option[index] = d.e.dichvu;
    if (d.e.dichvu == 'hls')
      this.modeHLS[index] = this.checkMode('hls', d.e);
    else
      this.modeHLS[index] = d.e.dichvu;
    if (this.locdataH264(d) == 2) {
      this.ser.showInfo('Chuẩn luồng video này không play được trên Web!');
    }
    else
      this.addItem(item, index, d.e.dichvu, d.e);
  }
  locdataH264(d) {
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
  addItemAll(item, d, index, dv) {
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
  isHls(idx: any) {
    return this.model[idx].hls;
  }
  isRtsp(idx: any) {
    return this.model[idx].rtsp;
  }
  isMjpeg(idx: any) {
    return this.model[idx].mjpeg;
  }
  isWs(idx: any) {
    return this.model[idx].ws;
  }
  isServiceAvailable(service, idx) {
    //  console.log(this.dataPlayer, idx)
    return true
    // return this.dataPlayer[idx].ouput[service].enable;
  }
  addItem(item, index, model, s: any) {
    let optionsCam = this.chonLuong(item, index, model, s);
    if (optionsCam.infor == '') {
      if (this.isNewItem(item)) {
        if (this.playerConfig[index] === '') {
          this.playerConfig[index] = this.inputConfigCamera(item, optionsCam, s);
          this.ser.transferData('playersStatus', this.dataPlayer);

          //Lúc này một cam mới đã được thêm vào layout và play thành công
          //console.log('Ổn áp')
          //kiểm tra xem có preset nào đang chạy hay ko, nếu có auto save preset
          if (this.ser.currentPlayingPreset != null) {
            console.log('một cam mới thêm vào preset đang chạy', this.ser.currentPlayingPreset)
            this.autoSavePreset();
          }
        } else
          this.ser.showInfo("Layout đã có camera !");
      } else {
        this.ser.showInfo("Camera đã được thêm vào dashboard");
      }
    }
    else {
      this.ser.showInfo(optionsCam.infor);
    }
    console.log('config', this.playerConfig);
  }

  autoSavePreset() {
    let favlist: share_layoutConfigCam = new share_layoutConfigCam();
    favlist.Id = this.ser.currentPlayingPreset.Id;
    favlist.Name = this.ser.currentPlayingPreset.ten;
    favlist.dashboard = this.ser.currentPlayingPreset.dashboard;
    favlist.playerConfig = this.ser.currentPlayingPreset.playerConfig;
    favlist.cols = this.ser.currentPlayingPreset.cols;
    favlist.rows = this.ser.currentPlayingPreset.rows;
    this.ser.transferData('UpdateFavoriteLayout', favlist);
  }

  inputConfigCamera(item, optionsCam, s: any) {
    // console.log('inputConfigCamera:----', item, optionsCam, s);
    let temp;
    if (item.enabled_ptz == 1) {
      let config_ptz = JSON.parse(item.config_ptz);
      temp = config_ptz.params
    }
    return {
      url: optionsCam.url_link,
      videoID: item.cameraId,      //api/cameras/all?orgId=superorg
      videoName: item.cameraId,    //api/cameras/all?orgId=superorg
      isPlayback: false,  //false
      autoPlay: true,    //false
      autoRestart: true, //false
      service: optionsCam.service.toUpperCase(),      //hls
      isPTZ: item.enabled_ptz == 1 ? true : false,
      codec: optionsCam.codec,
      restream: optionsCam.luongCamera,
      cutPicture: false,
      isTrueOut: s,
      configPtz: item.enabled_ptz == 1 ? temp : null
    };
  }
  chonLuong(item, index, model, s: any) {
    // console.log('Kiểm tra luồng ', s);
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
            //In HLS265 case, use webm
            url_link = this.globalConfig.link + s.link;
            codec = s.codec;
            service = 'webm';
          }
        }
        else {
          infor = " Luồng hls không tốt !";
        }
        //  }
        break;
      case 'rtsp':
        if (item.run_status === '2') {
          // url_link = s.link;
          // codec = s.codec;
          this.sendLink(item.cameraId, s.link);

          url_link = this.linkMjpeg.getSendMjpegLink(item.cameraId, s.link);
          codec = s.codec;
          service = 'mjpeg';
        }
        else {
          infor = " Luồng rtsp chưa tốt!";
        }
        break;
      case 'rtmp':
        if (item.run_status === '2') {
          // url_link = s.link;
          // codec = s.codec;
          url_link = this.linkMjpeg.getSendMjpegLink(item.cameraId, s.link);
          codec = s.codec;
          service = 'mjpeg';
        }
        else
          infor = " Luồng rtmp chưa tốt!";
        break;
      case 'ws':

        if (item.run_status === '2') {

          url_link = this.linkMjpeg.getSendMjpegLink(item.cameraId, s.link);
          codec = s.codec;
          service = 'mjpeg';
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
  async sendLink(cameraId: string, link) {
    const res = await this.api.getSendMjpegLink(cameraId, link);
    console.log(JSON.parse(res.response.status));
    if (res.respone.status == 200)
      return true
    else
      return false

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
    this.idx = idx;

  }
  allow_Drop(ev) {
    ev.preventDefault();

  }
  ListOutHover(index) {

  }
  trackBy(index: number, item: GridsterItem) {
    return item.id;
  }
  rmClick(index) {
    console.log('rm player from layout');
    if (index > -1) {
      let tam = this.playerConfig[index];
      this.ccid.listOfCurrentCCID.splice(this.ccid.listOfCurrentCCID.indexOf(tam), 1);
      this.ccid.queueOfRestartingCCID[index] = '';
      this.playerConfig[index] = '';
      this.option[index] = '';
      this.ser.transferData('playersStatus', this.dataPlayer);
    }

    //kiểm tra xem có đang chạy preset nào ko, có thì auto update
    if (this.ser.currentPlayingPreset != null) {
      try {
        this.api.createUpdateFavorite(this.ser.currentPlayingPreset.Id, this.ser.currentPlayingPreset.Name, JSON.stringify(this.dashboard), JSON.stringify(this.playerConfig), this.options.maxCols, this.options.maxRows, 1)
          .then(res => {
            if (res.code === 1) {
              this.ser.showSuccess('Cập nhật Preset thành công!');
              this.ser.transferData('UpdateFavoriteLayoutComplete', true);
            }
            else
              this.ser.showWarn('Cập nhật Preset không thành công!');
          })
      }
      catch (err) {
        this.toast.error('Lỗi :' + err, 'Thông báo', {
          tapToDismiss: true
        });
      }
    }
  }

  genQrCode(index) {
    console.log('genQrCode ', index);

    if (index > -1) {
      let tam = this.playerConfig[index];

      const dialogRef = this._clrDialogService.open(QrCodeComponent, { data: { content: 'true', data: tam, url: tam.url } });
      dialogRef.afterClosed().subscribe(result => {
        this.dialogResult = result;
        console.log(this.dialogResult);

      });
    }
  }

  refreshBtnResize(cameraId): void {
    let t = cameraId + '-player-container';
    let tam, tam1, tam2: any;
    setTimeout(() => {
      tam = this.box.getElementsByClassName(t)[0];
      tam1 = this.box.getElementsByClassName(cameraId + '-player-zoom-btns');
      tam2 = this.box.getElementsByClassName(cameraId + '-player-codec-txt');
      // console.log(tam.offsetHeight);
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

  onEventLuong(e, id) {
    //console.log(e, id);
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
      // this.addItemAllLuong(data, s, idx);
      this.addCameraId(data, idx, s);
    }, 200);
  }

  onEventDichVu(e, id) {
    console.log(e)
    switch (e) {
      case 'rtsp':
        // this.dichvu = '1';
        this.runPlayerMode('rtsp', id, this.dataPlayer[id]);
        break;
      case 'mjpeg':
        // setTimeout(() => {
        //  this.dichvu = '2';
        //console.log(this.dataPlayer)
        this.runPlayerMode('mjpeg', id, this.dataPlayer[id]);
        // }, 400);
        break;
      case 'ws':
        //   this.dichvu = '3';
        //  setTimeout(() => {
        this.runPlayerMode('ws', id, this.dataPlayer[id]);
        // }, 400);
        break;
      case 'hls':
        //  this.dichvu = '0';
        this.runPlayerMode('hls', id, this.dataPlayer[id]);
        break;
    }
  }
  stopVideo() {
    if (this.listOfPlayersJS.length > 0) {
      this.listOfPlayersJS.forEach(player => {
        // this.playerConfig.forEach((d, idx) => {
        player.killPlayer();
        // })
      })
    }
    if (this.listOfPlayers.length > 0) {
      this.listOfPlayers.forEach(player => {
        // this.playerConfig.forEach((d, idx) => {
        player.killPlayer();
        // })
      })
    }
  }


}
