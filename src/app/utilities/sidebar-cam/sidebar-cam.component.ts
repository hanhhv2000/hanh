import { Component, OnInit, ViewChild } from '@angular/core';
import { ConfirmComponent } from '../confirm/confirm.component';
//import { ConfirmComponent } from 'src/app/pages/dashboard/confirm/confirm.component';
import { share_layoutConfigCam, userInformation } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';
import { ToastrService } from 'ngx-toastr';
//import { ClarityModalSer } from '@clr/angular';
//import { DialogService } from 'dialog-service';




@Component({
  selector: 'app-sidebar-cam',
  templateUrl: './sidebar-cam.component.html',
  styleUrls: ['./sidebar-cam.component.css']
})
export class SidebarCamComponent implements OnInit {
  username: any = [];
  layout: any = [];
  objLayout: any = [];
  insideHTML = `<p>
  abcxyz
</p>`
  @ViewChild('confirmModal') modal: ConfirmModalComponent;
  modalContent = 'Chắc chắn xóa Layout này?';
  modalTitle = 'Xác nhận';
  openModal = false;
  ansModal: boolean = false;

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private shareData: ShareDataService,
    private ser: ShareDataService,
    private toast: ToastrService
  ) { }

  // camUrl: string = this.api.APIUrl;
  @ViewChild(ConfirmComponent) modal1: ConfirmComponent;
  confirm = false;
  name = "old name";
  tenLayout: string = '';

  showIt = false;
  subscription: Subscription;

  ngOnInit(): void {
    // let t = this.receive();
    // console.log(t);
    // if (t.signal) {
    //   this.refresh_userInfor();
    // }
  }
  ngAfterViewInit(): void {
    this.refresh_userInfor();
    let t = this.receive();
    console.log(t);
  }
  refresh_userInfor() {
    this.username = [];
    let data = this.auth.userInfo.userData;
    // console.log(data);
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }

  }

  LayoutToCam(id: string, ten: string, el) {
    let new_data = new share_layoutConfigCam();
    let cols = 0, rows = 0;
    let dashboard: any = [];
    // let ele = el.target.className;
    // console.log(ele);
    let element = document.getElementsByClassName(el.target.className);
    // //  console.log(element);
    element[0].addEventListener('mousedown', function (e) { e.preventDefault(); }, false);
    // element[0].setAttribute('onmouseover', "this.style.cursor = pointer");
    let layoutItem = this.shareData.userInfo.userData['data'];
    let tam_playCof: any = [];
    let t: number = 0;
    for (let i = 0; i < layoutItem.length; i++) {
      if (layoutItem[i].Id === id) {
        dashboard = layoutItem[i].dashboard;
        tam_playCof = layoutItem[i].playerConfig;
        cols = layoutItem[i].cols;
        rows = layoutItem[i].rows;
        break
      }
    }
    new_data.playerConfig = tam_playCof;
    new_data.cols = cols;
    new_data.rows = rows;
    new_data.dashboard = dashboard;
    new_data.Id = id;
    new_data.Name = ten;
    // this.shared.layoutConfigCam = new_data;
    // console.log(new_data);
    // // console.log(this.shared.layoutConfigCam);
    this.ser.currentDetail.next(new_data);
  }
  onMouseDown(e: MouseEvent) {
    if (e.detail > 1) e.preventDefault();
  }
  ListOnHover(e, Id) {
    let c = document.getElementsByClassName('ng_' + Id);
    //console.log(t, str, c);
    if (c.length > 0)
      c[0].setAttribute('style', 'visibility:visible');
  }
  ListOutHover(e, Id) {
    let c = document.getElementsByClassName('ng_' + Id);
    //  console.log(c);
    if (c.length > 0)
      c[0].setAttribute('style', 'visibility:hidden');
  }
  openmodal(id) {
    // this.dialog.withConfirm(
    //   title?: '',           // defaults to 'Confirm?'
    //   options?: {
    //     content?: string
    //     acceptButton?: string   // defaults to 'Yes'
    //     cancelButton?: string   // defaults to 'No
    //     cancelMessage?: string
    // ).subscribe(result => console.log('Confirm:', result));

  }

  deletelayout(s: string) {
    this.modal.openModal();
    this.tenLayout = s;
  }

  showModal() {
    this.showIt = true;
  }
  closeModal(newName: string) {
    this.showIt = false;
    if (newName) this.name = newName;
  }
  modalHit(e) {
    console.log(e);
    //this.ansModal = e;
    console.log(this.tenLayout);
    if (e) {
      this.del_record(this.tenLayout);
    }
  }
  onclick(Id) {
    if (this.ansModal)
      console.log(Id)
  }
  receiveChildData(e) {
    console.log(e);
    console.log(this.tenLayout);
    if (e) {
      this.del_record(this.tenLayout);
    }

  }
  del_record(LayoutName) {
    let infor = this.auth.userInfo.userData;   //: userInformation = new userInformation;
    const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;
    let d: any = [];
    let tam: boolean = false;
    // let chuoi: string = '';
    // let d_data: any = {};
    //d.push('super-admin');
    // this.data.push(this.shareData.layoutConfigCam);
    // infor = this.shareData.userInfo;
    // infor.roleIds = d;
    //  console.log(this.shared.layoutConfigCam.Id);
    // if (this.shareData.layoutConfigCam.Id !== '') {
    let prev_userData = infor['data'];
    if (prev_userData.length > 0) {
      for (let i = 0; i < prev_userData.length; i++) {
        if (prev_userData[i].Id === LayoutName) {
          tam = true;
          prev_userData.splice(i, 1);
          break;
        }
      }
      if (tam) {
        // const obj = Object.assign({}, this.shareData.layoutConfigCam); // convert arr to obj
        // infor.userData['data'].push(obj);
        infor.userData = this.auth.userInfo.userData;
        // let g = JSON.parse(prev_userData);
        //  console.log(prev_userData);
        this.save_layout(infor.userData, LayoutName);
      }
      else {
        this.toast.info('Layout không có trong danh sách', 'Thông báo', {
          tapToDismiss: true
        })
      }

      /*
      Login xong --> lưu lại object user từ api.
      Khi update user --> cop userInfo ra biến tạm, điều chỉnh lại theo field của api update user. Sau đó stringtify chỉ porperty Userdata của userinfo.
      Gọi api update user bằng biến tạm, ko dùng userinfo gốc.
      */

      // chuoi = JSON.stringify(prev_userData.push(this.shared.layoutConfigCam));
    } else {
      this.toast.info('Chưa chọn Camera Layout ! ', 'Thông báo', {
        // timeOut: 3000,
        tapToDismiss: true
      })
      //  console.log(prev_userData);
      // infor['userData'] = JSON.stringify({ "data": this.data });
      // this.save_layout(infor);
    }
    // } else {
    //   this.toast.info('Chưa chọn Camera Layout ! ', 'Thông báo', {
    //     // timeOut: 3000,
    //     tapToDismiss: true
    //   })
    // }
  }
  async save_layout(chuoi: any, ten: string) {
    const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status } = this.auth.userInfo;
    // this.auth.userInfo.userData = chuoi;
    try {
      const res = await this.api.createOrUpdateUser(userId, name, phoneNumber, email, orgId, roleIds, birthday, JSON.stringify(chuoi), status)

      //    console.log(data.code);
      if (res.code === 1) {
        this.auth.replaceUserDataInCache(chuoi);
        this.toast.success('Xóa Layout thành công!', 'Thông báo', {
          tapToDismiss: true
        });
        this.get_userData();
        this.username = [];
        setTimeout(() => {
          this.refresh_userInfor();
        }, 1000);
      }
      else {
        this.toast.info('Không xóa được layout này!', 'Thông báo', {
          tapToDismiss: true
        });
      }
      //  this.api.httpCall(this.camUrl + this.api.apiLists.tao_Layout, {}, chuoi, 'post').then(res => {
      //console.log(res.data);
      // if (data. == null) {
      //   this.toast.success('Xóa Layout ' + ten + ' thành công!', 'Thông báo', {
      //     tapToDismiss: true
      //   });
      // }
      // this.get_userData();
      // this.username = [];
      // setTimeout(() => {
      //   this.refresh_userInfor();
      // }, 1000);
      //this.refreshSerrList();
    } catch (err) {
      // console.log('Lỗi hệ thống')
      //  this.toastrService.danger(err['error'], 'Thông báo', { duration: this.duration + 2000 })
      this.toast.error('Lỗi : ' + err, 'Lỗi', {
        tapToDismiss: true
      });
    }
    // });
  }
  private get_userData(): any {
    let data = this.api.getUserByUsername(this.auth.userInfo.userId);
    console.log(data);
    // this.api.httpCall(this.camUrl + this.api.apiLists.get_username, {}, {}, 'get').then(res => {
    //   let obj = <any>res
    //   delete obj.createdBy
    //   delete obj.createdOn
    //   delete obj.hashedPassword
    //   delete obj.modifiedOn
    //   this.shareData.userInfo = obj;
    //   console.log(this.shareData.userInfo);
    // });
  }
  receive(): any {
    this.subscription = this.ser.currentDetail.subscribe(data => {
      console.log(data);
    })
  }

}
