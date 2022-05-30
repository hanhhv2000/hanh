import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { Config_Cam, ShareData, share_layoutConfigCam, spiner_sig, userInformation } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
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
  preset: share_layoutConfigCam;
  khoa: ShareData
  username: any = [];
  data: any = [];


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
  // userInfo: any = {
  //   "username": "super1",
  //   "name": "test",
  //   "phoneNumber": "0909897899",
  //   "email": "hn162@yopmail.com",
  //   "orgId": "superOrg",
  //   "roleIds": ["super_admin"],
  //   "birthday": "01/01/1990",
  //   "userData": '',
  //   "status": "mở"
  // }
  //--------------------------------------------------
  camConfig: any = [];

  constructor(private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private shared: ShareDataService, private auth: AuthService) { }
  // camUrl = this.api.APIUrl;
  ShareData: ShareData;
  subscription: Subscription;

  //camUrl = this.apiservice.APIUrl;

  style: string = '';
  async ngOnInit() {
    // console.log(this.responseData);
    //  if (this.responseData.length === 0) {
    await this.refreshLayout();

    //this.refreshLayout();
    //  if (this.configList.length === 0) {
    await this.refreshConfig();
    //  }
    //  if (this.CamUrlList.length === 0) {
    // console.log(this.configList);
    await this.refreshCamUrl();
    await this.refreshCam();
    //  console.log(this.CamUrlList);
    //await this.getcam_config(this.configList, this.CamUrlList);
    // }
    // this.get_userData();
    // console.log(this.transferData);
  }
  public async refreshLayout() {
    const res = await this.api.getAllMeta();
    this.responseData = res.data;
    this.camList = JSON.parse(res.data[1].metaValue);
    this.dashboardList = JSON.parse(res.data[0].metaValue);
    //console.log(this.responseData);
    //return this.responseData;
  }
  public async refreshConfig() {
    this.configList = await this.api.getAllCamerasWithoutServicesStatus();
    //  console.log(this.configList);
    //return res.data;
  }
  public async refreshCamUrl() {
    this.CamUrlList = await this.api.getStatusOfAllCameras();
  }
  refreshCam() {
    this.transferData = this.getcam_config(this.configList.data, this.CamUrlList.data);

  }
  public getcam_config(api1: any, api2: any): any {

    for (let i = 0; i < api1.length; i++) {
      this.Cam_Config = {
        url: '', videoID: '', videoName: '', isPlayback: false, autoPlay: false, autoRestart: false, service: 'hls',      //hls
        isPTZ: false
      }
      if (api1[i].cameraDescription === 'P1_BV ND1') continue;
      for (let j = 0; j < api2.length; j++) {
        if (api2[j].cameraId === api1[i].cameraId) {
          this.Cam_Config.url = api2[j].hls.link; break;
        }
      }
      this.Cam_Config.videoID = api1[i].cameraId;
      this.Cam_Config.videoName = api1[i].cameraDescription;
      this.Cam_Config.isPTZ = api1[i].ptz.enable == 0 ? false : true;
      this.camConfig.push(this.Cam_Config);
      // console.log(this.Cam_Config)
    }
    if (this.camConfig.length > 0) {
      this.trans_sig_pin(true);
      // console.log(this.camConfig)
    }
    //  console.log(this.camConfig);
    return this.camConfig;
  }

  // private get_userData(): any {
  //   // this.api.httpCall(this.camUrl + this.api.apiLists.get_username, {}, {}, 'get').then(res => {
  //   //   let obj = <any>res
  //   //   // delete obj.createdBy
  //   //   // delete obj.createdOn
  //   //   // delete obj.hashedPassword
  //   //   // delete obj.modifiedOn
  //   //   this.shared.userInfo = obj;
  //   // });
  // }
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
  ngAfterViewInit() {
    // console.log(this.shared.userInfo);

  }

  changeSelected(data, event): void {
    console.log(data);
    console.log(event);
  }

  get_opt_grid(file: string): any {
    if (this.dashboardList.length > 0) {
      for (let i = 0; i < this.dashboardList.length; i++) {
        // console.log(this.dashboardList[i]);
        if (this.dashboardList[i].Style === file) {
          return this.dashboardList[i].Detail;
          // break;
        }
      }

    }
  }
  openFile(ten: string, fileName: string, ele) {
    let new_data = new share_layoutConfigCam();
    let tam_playCof: any = [];
    let t: number = 0;

    let element = document.getElementsByClassName(ele.target.className);
    //console.log(element);
    element[0].addEventListener('mousedown', function (e) { e.preventDefault(); }, false);

    this.objLayout = this.get_opt_grid(fileName); //this.create_opt_camera(fileName);
    if (this.objLayout['dashboard'].length <= this.transferData.length) {
      t = this.objLayout['dashboard'].length;
    }
    else {
      t = this.transferData.length;
    }
    for (let i = 0; i < t; i++) {
      tam_playCof.push(this.transferData[i]);
    }
    new_data.playerConfig = tam_playCof;
    new_data.cols = this.objLayout['maxCols'];
    new_data.rows = this.objLayout['maxRows'];
    new_data.dashboard = this.objLayout['dashboard'];
    new_data.Id = fileName;
    new_data.Name = ten;
    this.shared.layoutConfigCam = new_data;
    //  console.log(this.preset);
    // console.log(this.shared.layoutConfigCam);
    this.ser.currentDetail.next(new_data);
    // console.log(new_data);
  }
  private trans_sig_pin(sig: boolean) {
    let new_sig = new spiner_sig();
    new_sig.signal = sig;
    this.ser.currentDetail.next(new_sig);
    //console.log(new_sig.signal);

  }

  ngOnDestroy() {
    //this.subscription.unsubscribe();
  }
  saveLayout(LayoutName: string, Name: string): any {
    let infor: any = this.auth.userInfo.userData;  //: userInformation = new userInformation;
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
          this.save_layout(infor);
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
      console.log(res.code, res.msg);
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

    // console.log(chuoi)
    // this.api.httpCall(this.camUrl + this.api.apiLists.tao_Layout, {}, chuoi, 'post').then(res => {
    //   //console.log(res.data);
    //   if (res !== null) {
    //     this.toast.success('Tạo Layout mới thành công!', 'Thông báo', {
    //       tapToDismiss: true
    //     });
    //   }
    //   this.get_userData();
    //   //this.refreshSerrList();
    // }).catch(err => {
    //   // console.log('Lỗi hệ thống')
    //   //  this.toastrService.danger(err['error'], 'Thông báo', { duration: this.duration + 2000 })
    //   this.toast.error('Lỗi :' + err, 'Lỗi', {
    //     tapToDismiss: true
    //   });
    // });
  }
  scrollTo(className: string): void {

    const elementList = document.querySelectorAll('span' + className);
    const elementList_ = document.querySelectorAll("cds-icon");
    const element = elementList[0] as HTMLElement;
    //console.log(elementList);
    // console.log(elementList_);
    // element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  // get_element(e) {
  //   console.log(e)
  // }
  treeNodeOnHover(e, id) {
    // let tag = e.fromElement;
    let t = e.target.className;// tag.classList.value;
    // console.log(t);
    let s = t.indexOf('ng-tns');
    let str = t.substring(s);

    let d = document.getElementsByTagName('SPAN')[0];
    // console.log(d);
    let c = document.getElementById(id);
    //  console.log(c);
    // if (c.length > 0)
    // c[0].setAttribute('style', 'visibility:visible');
    c.style.visibility = 'visible';

  }
  treeNodeOutHover(e, id) {
    // let tag = e.fromElement;
    let t = e.target.className;// tag.classList.value;
    let s = t.indexOf('ng-tns');
    let str = t.substring(s);

    // let c = document.getElementsByClassName(str + ' ' + id);
    let c = document.getElementById(id);
    c.style.visibility = 'hidden';
    //  console.log(c);
    // if (c.length > 0)
    //   c[0].setAttribute('style', 'visibility:hidden');
  }
}
