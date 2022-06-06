import { AfterViewInit, Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CompactType, DisplayGrid, GridsterConfig, GridsterItem, GridsterItemComponentInterface, GridType } from 'angular-gridster2';
//import { Alert } from 'selenium-webdriver';
import '@cds/core/icon/register.js';
//import { ClarityIcons, userIcon } from '@cds/core/icon';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { CameraStatusEnum, Config_Cam, resize_scr, ShareData, share_layoutConfigCam, spiner_sig, User } from '../../share-data';
import { ShareDataService } from '../../share-data.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { FloatingActionButton } from 'ng-floating-action-menu';
import { LayoutComponent } from 'src/app/utilities/modal/layout/layout.component';
import { AuthService } from 'src/app/services/auth.service';
import { PresetComponent } from 'src/app/utilities/modal/preset/preset.component';
import { DialogService } from 'src/app/services/dialog.service';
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
  // options: GridsterConfig;
  //@ViewChild(LayoutComponent) mymodal: LayoutComponent;
  @ViewChild('layoutModal') modal: LayoutComponent;
  @ViewChild(PresetComponent) modalPreset: PresetComponent;
  @ViewChild(PresetComponent) modalPrt: PresetComponent;

  // user: User = { firstName: "Joe", lastName: "Smith" };
  user: User = { firstName: "", lastName: "" };

  dashboard: Array<GridsterItem> = [];
  playerConfig: any = [];
  default: Array<GridsterItem> = [];
  col: number = 4;
  row: number = 4;
  styles: Style[] = [];
  selectedStyle: string;
  rb_value: number;
  downloadingFile: boolean = true;
  sig_resize: resize_scr;
  camList: any = [];
  idx: any;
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
      label: 'Cấu hình Preset',
      onClick: function () {
        window.display_cam_global_this.modalHitpreset();
      }
    },
    {
      iconClass: 'ion-social-linkedin',
      label: 'linkedin',
      onClick: function () { }
    }
  ];
  constructor(
    private router: Router,
    private ser: ShareDataService,
    private toast: ToastrService,
    private auth: AuthService,
    private api: ApiService,
    private dialog: DialogService,
  ) {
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
  sharedData: share_layoutConfigCam = null;
  subscription: Subscription;
  subscrption: Subscription;
  resize: resize_scr;
  sig: spiner_sig;

  options: GridsterConfig = {
    gridType: GridType.Fit,
    margin: 2,
    // enableEmptyCellDrop: true,
    // emptyCellDropCallback: this.drop,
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
    maxRows: this.row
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

  public modalHit(): void {
    this.modal.open(this.user);
  }
  public modalHitpreset(): void {
    this.modalPreset.open(this.user);
    //this.onCustomConfirm();
    // this.modalPrt.open();
  }
  async ngOnInit() {
    window.display_cam_global_this = this;
    await this.ReceiveData();
    await this.GridResize();
    await this.GridDefault();
    // this.camList = await this.api.getAllCamerasWithoutServicesStatus();
    this.playerConfig = Array(this.dashboard.length).fill('');
    //console.log(this.camList);
  }
  ngAfterViewInit() {
    console.log(`Current route: ${this.router.url}`);

    this.modal.bhit.subscribe(user => {
      this.user = user;
      if (this.user.firstName !== '') {
        this.saveLayout(this.user.firstName);
        // console.log(this.user.firstName);
      }
      else {
        this.toast.info('Tên layout không được để trống !', 'Thông báo', {
          tapToDismiss: true
        })
      }
    });
  }
  ReceiveData() {
    this.subscription = this.ser.currentDetail.subscribe(msg => {
      this.sharedData = msg
      this.GridData(this.sharedData);
      //  console.log(this.sharedData);
    });
  }
  onCustomConfirm() {
    console.log('abc')
    this.dialog.confirm({
      title: 'Delete item',
      content: 'Are you sure you want to delete this <b>item</b>? The operation cannot be reverted',
      acceptText: 'Delete',
      acceptType: 'warning',
      iconShape: null,
    });
  }

  GridResize() {
    this.subscrption = this.ser.currenttinhieu.subscribe(msg => {
      this.sig_resize = msg
      //      console.log(this.sig_resize);
      setTimeout(() => {
        this.refresh_size(this.sig_resize);
      }, 100);

    });

  }
  refresh_size(s) {
    console.log(s);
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
    // console.log(this.dashboard);
  }
  GridData(datashare: share_layoutConfigCam) {
    this.options.maxCols = datashare.cols;
    this.options.maxRows = datashare.rows;
    this.dashboard = datashare.dashboard;
    this.playerConfig = datashare.playerConfig;
    this.changedOptions();
    // if (this.options.api) {
    //   this.options.api.optionsChanged();
    // }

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
    // receive(): any {
    //   this.subscription = this.ser.currentDetail.subscribe(data => {
    //     console.log(data);
    //   })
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
    console.log(this.data);
  }

  removeItem($event: MouseEvent | TouchEvent, item): void {
    $event.preventDefault();
    $event.stopPropagation();
    this.dashboard.splice(this.dashboard.indexOf(item), 1);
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
  //   itemChange() {
  //     // call function to update widget here
  //     this..updateDashboard().subscribe(data=>{
  //     });
  // }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
    if (this.subscrption) {
      this.subscrption.unsubscribe();
    }
  }
  layoutmodalHit(element) {
    console.log(element);
  }
  drop(ev) {
    ev.preventDefault();
    // tạo array chứa camera(có chiều dài = dasboard).
    var item = JSON.parse(ev.dataTransfer.getData("item"));
    console.log(item, this.idx);
    if (item.output.hls.enable && item.output.hls.status == CameraStatusEnum.running) {
      setTimeout(() => {
        this.addItem(item);
      }, 500);
    } else {
      this.toast.info("Service HLS không kích hoạt", "Không xem được stream");
    }

    // this.addItem(item);
  }
  addItem(item) {
    // let newItem: any;

    // if (typeof item == "string") {
    //   newItem = JSON.parse(item);
    // } else {
    //   newItem = item;
    // }
    // console.log(newItem);
    if (this.isNewItem(item) === true) {
      if (item.output.hls.enable && item.output.hls.status === 1) {
        // this.dashboard.push({ cols: undefined, rows: undefined, y: 0, x: 0, data: newItem });
        // let tam: Config_Cam ;
        // ={
        //   url: '',          //api/cameras/status?orgId=superorg
        //       videoID: '',      //api/cameras/all?orgId=superorg
        //       videoName: '',    //api/cameras/all?orgId=superorg
        //       isPlayback: false,  //false
        //       autoPlay: false,    //false
        //       autoRestart: false, //false
        //       service: 'hls',      //hls
        //       isPTZ: false
        // };
        // // tam.url = item.output.hls.link;
        // tam.videoID = item.cameraId;
        // tam.videoName = item.cameraDescription;
        // tam.autoPlay = false;
        // tam.isPlayback = false;  //false
        // // autoPlay: false=   //false
        // tam.autoRestart = false, //false
        //   tam.service = 'hls';      //hls
        // tam.isPTZ = false
        // this.playerConfig.push(this.Cam_Config);
        // this.playerConfig =Array(this.dashboard.length).fill('');
        // if (this.playerConfig.length === 0)
        //   this.playerConfig = Array(this.dashboard.length).fill('');
        //console.log(tam);
        console.log(this.playerConfig);

        this.playerConfig[this.idx] = {
          url: item.output.hls.link,          //api/cameras/status?orgId=superorg
          videoID: item.cameraId,      //api/cameras/all?orgId=superorg
          videoName: item.cameraDescription,    //api/cameras/all?orgId=superorg
          isPlayback: false,  //false
          autoPlay: false,    //false
          autoRestart: false, //false
          service: 'hls',      //hls
          isPTZ: false
        };
        //  this.playerConfig.push(this.Cam_Config);
        console.log(this.playerConfig, this.idx);
        // this.appData.localStorageSet("dashboard_data", this.dashboard);
        // this.broadcast.broadcast("addItemToDashboardSuccess", newItem.cameraId);
      } else {
        this.toast.info("Không xem stream được", "Service HLS không được kích hoạt");
      }
    } else {
      this.toast.info("Camera đã được thêm vào dashboard");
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
  allowDrop(ev) {
    ev.preventDefault();
    console.log(ev)
  }
  ListOnHover(e, index) {
    // let c = document.getElementsByClassName('ng_' + Id);
    this.idx = '';
    console.log(index);
    this.idx = index;
    // if (c.length > 0)
    //   c[0].setAttribute('style', 'visibility:visible');


  }
}
