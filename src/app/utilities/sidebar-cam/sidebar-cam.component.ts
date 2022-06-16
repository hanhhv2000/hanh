import { Component, OnInit, ViewChild } from '@angular/core';
import { ConfirmComponent } from '../confirm/confirm.component';
//import { ConfirmComponent } from 'src/app/pages/dashboard/confirm/confirm.component';
import { share_layoutConfigCam, spiner_sig, userInformation } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { fromEvent, Observable, Subscription } from 'rxjs';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';
//import { Console } from 'console';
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
  constructor(private api: ApiService, private shareData: ShareDataService
    , private ser: ShareDataService, private toast: ToastrService, private auth: AuthService) { }
  //camUrl: string = this.api.APIUrl;
  @ViewChild(ConfirmComponent) modal1: ConfirmComponent;
  confirm = false;
  name = "old name";
  tenLayout: string = '';

  showIt = false;
  subscription: Subscription;
  ShareData: share_layoutConfigCam;
  th: spiner_sig;

  ngOnInit(): void {
    // let t = this.receive();
    // console.log(t);
    // if (t.signal) {
    // this.refresh_userInfor();
    this.subscription = this.ser.currentDetail.subscribe(message => this.ShareData = message);
    // }
  }
  ngAfterViewInit() {
    //  await
    // const el = document.getElementsByTagName("CLR-BUTTON-GROUP")[0];
    // const tam = el.firstElementChild.getElementsByTagName("BUTTON")[0];
    //tam.addEventListener('click', this.btn_click.bind(this));
    // const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    // for (var i = 0; i < btn_group.length; i++) {
    //   let a = btn_group[i].firstElementChild.getElementsByTagName("DIV");
    //   console.log(a);
    //   //  a.setAttribute('style', 'width:28px;height:28px');
    //   let b = btn_group[i].firstElementChild.getElementsByTagName("BUTTON")[0];
    //   b.setAttribute('style', 'min-width:1.6rem; height:4vh;padding: 0px');
    //   console.log(b);

    // }
    this.refreshbutton();


    this.subscription = this.ser.currentSig.subscribe(data => {
      // var s = Object.keys(data).find((key) => { return data[key] });
      //  console.log(data);
      this.th = data;
      if (this.th.signal === true) {
        // this.username = [];
        setTimeout(() => {
          this.refreshFavorite();
        }, 200);
        //  this.refresh_userInfor();
      }
    })

  }
  async refreshFavorite() {
    this.username = [];
    const res = await this.api.getAllFavorites();

    if (res['data'] !== undefined) {
      for (let i = 0; i < res['data'].length; i++) {
        let tam = new share_layoutConfigCam();
        tam.Id = res['data'][i].favoriteId;
        tam.Name = res['data'][i].favoriteName;
        tam.cols = res['data'][i].maxCols;
        tam.rows = res['data'][i].maxRows;
        tam.dashboard = JSON.parse(res['data'][i].dashboard);
        tam.playerConfig = JSON.parse(res['data'][i].playerConfig);
        this.username.push(tam);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
      // console.log(this.username.sort());
      setTimeout(() => {
        this.refreshbutton();
      }, 300);
    }
    //console.log(this.username)
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    //console.log(data.userData);
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    // console.log(this.username.sort());
    setTimeout(() => {
      this.refreshbutton();
    }, 200);
    // console.log(this.username)
  }
  refreshbutton() {
    const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    for (var i = 0; i < btn_group.length; i++) {
      let a = btn_group[i].getElementsByTagName("CDS-ICON")[0];
      a.setAttribute('style', 'margin-top:-0.6rem;color : white');
      //  a.setAttribute('style', 'width:28px;height:28px');
      let b = btn_group[i].firstElementChild.getElementsByTagName("BUTTON")[0];
      b.setAttribute('style', 'min-width:1.5rem; height:4vh;padding: 0px;border:transparent;');
      b.addEventListener("mouseenter", event => {
        // b.classList.add("showToolTip");
        b.setAttribute('style', 'min-width:1.5rem; height:4vh;padding: 0px;border:transparent; background: #cccccc;')
      });
      b.addEventListener("mouseleave", event => {
        //   b.classList.remove("showToolTip");
        b.setAttribute('style', 'min-width:1.5rem; height:4vh;padding: 0px;border:transparent;');
      });
      // b.setAttribute('onmouseover', "this.style.color='#cccccc';")
      // b.setAttribute('onmouseout', "this.style.color='#f0f3f5';")
      // console.log(b);
    }
  }

  LayoutToCam(id: string, ten: string, el) {
    let new_data = new share_layoutConfigCam();

    let layoutItem: any = this.username;
    //console.log(layoutItem);
    // let tam_playCof: any = [];
    // let t: number = 0;
    for (let i = 0; i < layoutItem.length; i++) {
      if (layoutItem[i].Id === id) {
        new_data.dashboard = layoutItem[i].dashboard;
        new_data.playerConfig = layoutItem[i].playerConfig;
        new_data.cols = layoutItem[i].cols;
        new_data.rows = layoutItem[i].rows;
        new_data.Id = id;
        new_data.Name = ten;
        //  console.log(new_data);
        break;
      }
    }

    this.ser.changeDetail(new_data);
  }
  onMouseDown(e: MouseEvent) {
    if (e.detail > 1) e.preventDefault();
  }
  ListOnHover(e, Id) {
    // let c = document.getElementsByClassName('ng_' + Id);
    // //console.log(t, str, c);
    // if (c.length > 0)
    //   c[0].setAttribute('style', 'visibility:visible');
    let c = document.getElementById('ng_' + Id);
    c.style.visibility = 'visible';

  }
  ListOutHover(e, Id) {
    // let c = document.getElementsByClassName('ng_' + Id);
    // //  console.log(c);
    // if (c.length > 0)
    //   c[0].setAttribute('style', 'visibility:hidden');
    let c = document.getElementById('ng_' + Id);
    c.style.visibility = 'hidden';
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
    if (e) {
      this.del_record(this.tenLayout);
    }
  }
  onclick(Id) {
    if (this.ansModal)
      console.log(Id)
  }
  receiveChildData(e) {
    // console.log(e);
    //  console.log(this.tenLayout);
    if (e) {
      this.del_record(this.tenLayout);
    }

  }
  async del_record(LayoutName: string) {

    // let tam: boolean = false;
    try {
      const res = await this.api.deleteFavorite(LayoutName);
      if (res.code === 1) {
        this.toast.success('Xóa thành công!', 'Thông báo', {
          tapToDismiss: true
        });
        this.username = [];
        setTimeout(() => {
          this.refreshFavorite();
        }, 1000);
      }
      else
        this.toast.info('Xóa không thành công!', 'Thông báo', {
          tapToDismiss: true
        });

    }
    catch (err) {

      this.toast.error('Lỗi :' + err, 'Lỗi', {
        tapToDismiss: true
      });
    }
    // let infor: any = this.username;

    // let prev_userData = this.username;
    // if (prev_userData !== undefined) {
    //   for (let i = 0; i < prev_userData.length; i++) {
    //     if (prev_userData[i].Id === LayoutName) {
    //       tam = true;
    //       prev_userData.splice(i, 1);
    //     //  infor.userData['data'] = prev_userData;
    //       break;
    //     }
    //   }
    //   //  console.log(infor);
    //   if (tam) {
    //       this.save_layout(infor.userData, LayoutName);
    //   }
    //   else {
    //     this.toast.info('Layout không có trong danh sách', 'Thông báo', {
    //       tapToDismiss: true
    //     })
    //   }

    /*
    Login xong --> lưu lại object user từ api.
    Khi update user --> cop userInfo ra biến tạm, điều chỉnh lại theo field của api update user. Sau đó stringtify chỉ porperty Userdata của userinfo.
    Gọi api update user bằng biến tạm, ko dùng userinfo gốc.
    */

    // chuoi = JSON.stringify(prev_userData.push(this.shared.layoutConfigCam));
    // } else {
    //   this.toast.info('Chưa chọn Camera Layout ! ', 'Thông báo', {
    //     // timeOut: 3000,
    //     tapToDismiss: true
    //   })

    // }
  }
  async save_layout(chuoi: any, ten: string) {
    //console.log(JSON.stringify(chuoi));
    try {
      const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;

      const res = await this.api.createOrUpdateUser(userId, name, phoneNumber, email, orgId, roleIds, birthday, JSON.stringify(chuoi), status);

      if (res.code === 1) {
        // this.auth.replaceUserDataInCache(chuoi);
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
        this.toast.info('Không xóa được layout !', 'Thông báo', {
          tapToDismiss: true
        });
      }

    } catch (err) {
      // console.log('Lỗi hệ thống')
      //  this.toastrService.danger(err['error'], 'Thông báo', { duration: this.duration + 2000 })
      this.toast.error('Lỗi xóa Layout :' + err, 'Lỗi', {
        tapToDismiss: true
      });
      // });
    }
  }
  private async get_userData() {

    // const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;
    try {
      //  const username = this.auth.userInfo.userId;
      const res = await this.api.getUserByUsername(this.auth.userInfo.userId);
      if (res.code === 1) {
        this.auth.replaceUserDataInCache(res.data.userData);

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
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  onDrag(ev, id) {
    ev.dataTransfer.setData("id", JSON.stringify(id));
    // console.log(ev, id, this.username);
  }
}
