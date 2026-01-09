import { Component, Input, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { Config_Cam, share_layoutConfigCam, spiner_sig } from '../../services/share-data';
import { ShareDataService } from '../../services/share-data.service';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import layoutData from '../../../assets/layout-tree.json';
import detailLayoutData from '../../../assets/detail-layout.json';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Input() height: number = 0;
  // @Output() public found = new EventEmitter<any>();
  selected: boolean = false;
  camList: any = [];
  dashboardList: any = [];
  opt_gv: any = {};
  opt: any = {};
  objLayout: any = {};
  configList: any = [];
  CamUrlList: any = [];
  responseData: any = [];
  transferData: any = [];
  preset: share_layoutConfigCam = {
    cols:0,
    rows:0,
    dashboard:[],
    playerConfig:[],
    Name:'',
    Id :'',
    status:false,
    codec:'',
    restream:''
  };
  khoa: ShareData={
    files: [],
    text: '',
    title: '',
    url: ''
  };
  username: any = [];
  data: any = [];
  // }

  //-----------------config Cam------------------------------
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
   ShareData: share_layoutConfigCam={
    cols:0,
    rows:0,
    dashboard:[],
    playerConfig:[],
    Name:'',
    Id :'',
    status:false,
    codec:'',
    restream:''
   };
  camConfig: any = [];
  constructor(private ser: ShareDataService, private api: ApiService, private toast: ToastrService,
    private shared: ShareDataService, private auth: AuthService) {
    // console.log("CONSTRUCTOR CALLED");
  }
 
  subscription: Subscription[]=[];
  style: string = '';
  async ngOnInit() {
    console.log("ngOnInit CALLED");
    setTimeout(() => {
      // this.refreshLayout();
      this.camList = layoutData;
      // console.log('res', this.camList);
      this.dashboardList = detailLayoutData;
    }, 400);

    // this.camList = layoutData;

    // this.refreshConfig();
    // this.refreshCam();
    // this.subscription = this.ser.currentDetail.subscribe(message => this.ShareData = message);
  }
  // public async refreshLayout() {
  //   console.log("refreshLayout START");
  //   try {
  //     const res = await this.api.getAllMeta();
  //     if (res.code == 1 && res.data.length > 0) {
  //       // this.camList = JSON.parse(res.data[1].metaValue);
  //       this.dashboardList = JSON.parse(res.data[0].metaValue);
  //       this.trans_sig_pin(true);
  //     }
  //     console.log('data', res.data);
  //     console.log('dashboard', this.dashboardList);
  //   }
  //   catch (err) {
  //     this.toast.error('Lỗi load data: ' + err, 'Lỗi', {
  //       tapToDismiss: true
  //     })
  //   }
  // }
  // public async refreshConfig() {
  //   this.configList = await this.api.getAllCameras(false);
  // }

  async refreshCam() {
    this.transferData = await this.getcam_config(this.configList.data);
  }
  public getcam_config(api1: any): any {

    for (let i = 0; i < api1.length; i++) {
      this.Cam_Config = {
        url: '', videoID: '', videoName: '', isPlayback: false, autoPlay: false, autoRestart: false, service: 'hls',      //hls
        isPTZ: false
      }
      if (api1[i].output.hls.link !== "") {
        this.Cam_Config.url = api1[i].output.hls.link;
        this.Cam_Config.videoID = api1[i].cameraId;
        this.Cam_Config.videoName = api1[i].cameraDescription;
        this.Cam_Config.isPTZ = api1[i].ptz.enable == 0 ? false : true;
        this.camConfig.push(this.Cam_Config);
      }
    }
    if (this.camConfig.length > 0) {
      this.trans_sig_pin(true);
    }
    return this.camConfig;
  }
  // private async get_userData() {
  //   try {
  //     //  const username = this.auth.userInfo.userId;
  //     const res = await this.api.getUserByUsername(this.auth.userInfo.userId);
  //     if (res.code === 1) {
  //       this.auth.replaceUserDataInCache(res.data.userData);
  //       this.trans_sig_pin(true);
  //     } else {
  //       // this.auth.replaceUserDataInCache(, JSON.stringify(chuoi), status);
  //       this.toast.info('Không tải được user !', 'Thông báo', {
  //         tapToDismiss: true
  //       });
  //     }

  //   } catch (err) {
  //     this.toast.error('Lỗi :' + err, 'Lỗi', {
  //       tapToDismiss: true
  //     });
  //   }

  // }
  ngAfterViewInit() {
    // console.log(this.shared.userInfo);
  }

  get_opt_grid(file: string): any {
    if (this.dashboardList.length > 0) {
      for (let i = 0; i < this.dashboardList.length; i++) {
        if (this.dashboardList[i].Style === file) {
          return this.dashboardList[i].Detail;
        }
      }

    }
  }
  openFile(ten: string, fileName: string, ele:any) {
    console.log('ten', ten, fileName);
    //Chọn play một sample layout mới, xóa current preset nếu có
    this.ser.currentPlayingPreset = null
    let new_data = new share_layoutConfigCam();
    let tam_playCof: any = [];
    let t: number = 0;
    this.objLayout = this.get_opt_grid(fileName);
    if (this.objLayout['dashboard'].length <= this.transferData.length) {
      t = this.objLayout['dashboard'].length;
    }
    else {
      t = this.transferData.length;
    }
    for (let i = 0; i < t; i++) {
      tam_playCof.push(this.transferData[i]);
    }
    new_data.cols = this.objLayout['maxCols'];
    new_data.rows = this.objLayout['maxRows'];
    new_data.dashboard = this.objLayout['dashboard'];
    new_data.playerConfig = [];
    new_data.Id = fileName;
    new_data.Name = ten;
    this.shared.layoutConfigCam = new_data;
    this.ser.transferData('Layout', new_data);
    this.ser.transferData('playersStatus', '');
  }
  private trans_sig_pin(sig: boolean) {
    let new_sig = new spiner_sig();
    new_sig.signal = sig;
    this.ser.changeSig(new_sig);

  }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }
  saveLayout(LayoutName: string, Name: string): any {
    let infor: any = this.auth.userInfo?.userData;  //: userInformation = new userInformation;
    let d: any;
    let tam: boolean = false;

    this.data.push(this.shared.layoutConfigCam);

    if (this.shared.layoutConfigCam.Id !== '') {
      if (infor['data'] !== undefined) {
        let prev_userData = infor['data'];
        for (let i = 0; i < prev_userData.length; i++) {
          if (prev_userData[i].Name === Name && prev_userData[i].Id === LayoutName) {
            tam = true;
            break;
          }
        }
        if (!tam) {
          const obj = Object.assign({}, this.shared.layoutConfigCam); // convert arr to obj
          infor['data'].push(obj);
          // d = JSON.stringify(infor);
          // this.save_layout(infor);
        }
        else {
          this.toast.info('Layout đã có trong danh sách', 'Thông báo', {
            tapToDismiss: true
          })
        }
      } else {
        infor = { "data": this.data };
        // this.save_layout(infor);
      }
    } else {
      this.ser.showInfo('Chưa chọn Camera Layout ! ')
    }
  }
  // async save_layout(newUserData: any) {
  //   try {
  //     const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;
  //     const res = await this.api.createOrUpdateUser(userId, name, phoneNumber, email, orgId, roleIds, birthday, JSON.stringify(newUserData), status, 0);
  //     if (res.code === 1) {
  //       this.auth.replaceUserDataInCache(newUserData);
  //       this.toast.success('Tạo Layout mới thành công!', 'Thông báo', {
  //         tapToDismiss: true
  //       });
  //       this.get_userData();
  //     }
  //     else {
  //       this.ser.showInfo('Không tạo được layout ! ')
  //     }
  //   } catch (err) {
  //     this.ser.showError('Lỗi :' + err);
  //   }
  // }
  scrollTo(className: string): void {
    const elementList = document.querySelectorAll('span' + className);
    const elementList_ = document.querySelectorAll("cds-icon");
    const element = elementList[0] as HTMLElement;
  }
  treeNodeOnHover(e:any, id:any) {
    let c = document.getElementById(id)==null?document.getElementById(id):null;
    if (c) {
  c.style.visibility = 'visible';
}
    // c.style.visibility = 'visible';
  }
  treeNodeOutHover(e:any, id:any) {
    let c = document.getElementById(id);
   if (c) {
  c.style.visibility = 'hidden';
}
  }
}
