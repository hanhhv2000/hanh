import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { ConfirmComponent } from '../confirm/confirm.component';
import { share_layoutConfigCam, spiner_sig, userInformation } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from '../modal/xacnhan/xacnhan.component';


@Component({
  selector: 'app-sidebar-cam',
  templateUrl: './sidebar-cam.component.html',
  styleUrls: ['./sidebar-cam.component.css']
})
export class SidebarCamComponent implements OnInit {
  @Input() height: number;
  @ViewChild('confirmModal') modal: ConfirmModalComponent;
  @ViewChild(XacnhanComponent) modalconfirm: XacnhanComponent;
  @ViewChild(ConfirmComponent) modalUpdate: ConfirmComponent;
  username: any = [];
  layout: any = [];
  tenLayout: string = '';
  private subscription: Subscription = new Subscription();
  ShareData: share_layoutConfigCam;
  //th: spiner_sig;
  constructor(private api: ApiService, private ser: ShareDataService, private toast: ToastrService, private auth: AuthService) { }
  ngOnInit(): void {
    if (this.username.length === 0)
      this.refreshFavorite();
    this.subscription = this.ser.subscribe('UpdateFavoriteLayoutComplete', data => {
      //this.th = data;
      if (data) {
        this.refreshFavorite();
      }
    })

  }
  ngAfterViewInit() {

  }
  async refreshFavorite() {
    this.username = [];
    try {
      const res = await this.api.getAllFavorites();
      // console.log(res)
      if (res['code'] === 1) {
        res['data'].forEach(d => {
          let tam = new share_layoutConfigCam();
          tam.Id = d.favoriteId;
          tam.Name = d.favoriteName;
          tam.cols = d.maxCols;
          tam.rows = d.maxRows;
          tam.dashboard = JSON.parse(d.dashboard);
          tam.playerConfig = JSON.parse(d.playerConfig);
          this.username.push(tam);
        })
        this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
        // console.log(this.username.sort());
        // setTimeout(() => {
        //   this.refreshbutton();
        // }, 350);
      }
    } catch (err) {
      this.toast.error('Lỗi load data: ' + err, 'Lỗi', {
        tapToDismiss: true
      })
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
    // setTimeout(() => {
    //   this.refreshbutton();
    // }, 200);
    // console.log(this.username)
  }
  refreshbutton() {
    const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    for (var i = 0; i < btn_group.length; i++) {
      let a = btn_group[i].getElementsByTagName("CDS-ICON")[0];
      a.setAttribute('style', 'color : white');
      let b = btn_group[i].firstElementChild.getElementsByTagName("BUTTON")[0];
      b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
      // b.addEventListener("mouseenter", event => {
      //   b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none; cursor: default')
      // });
      // b.addEventListener("mouseleave", event => {
      //   b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
      // });
      // let d = b.getAttribute('aria-expanded');
      // console.log(d);
      b.addEventListener('click', this.onClickButton.bind(this));

      // if (d === 'true') {
      //   let e = document.getElementsByClassName('dropdown-menu clr-button-group-menu clr-popover-content ng-star-inserted')[0];
      //   console.log(e)
      //   // let f = e.getElementsByTagName('button');
      //   // for (let j = 0; j < f.length; j++) {
      //   //   f[j].setAttribute('style', 'font-size: 12px');
      //   // }
      // }
    }

    // const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    // for (var i = 0; i < btn_group.length; i++) {
    //   // let c = btn_group[i].firstElementChild.className
    //   let a = btn_group[i].getElementsByTagName("CDS-ICON")[0];
    //   a.setAttribute('style', 'color : white');
    //   let b = btn_group[i].firstElementChild.getElementsByTagName("BUTTON")[0];
    //   b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
    //   // let d = btn_group[idx].getElementsByClassName(c)[0];
    //   // d.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
    //   console.log(b);
    //   b.addEventListener("mouseenter", event => {
    //     b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;')
    //   });
    //   b.addEventListener("mouseleave", event => {
    //     b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
    //   });
    //   let d = b.getAttribute('aria-expanded');
    //   if (d) {
    //     let e = document.getElementsByClassName('dropdown-menu clr-button-group-menu clr-popover-content ng-star-inserted')[0];
    //     //console.log(e)
    //     let f = e.getElementsByTagName('button');
    //     for (let j = 0; j < f.length; j++) {
    //       f[j].setAttribute('style', 'font-size: 12px');
    //     }
    //   }
    //   // d.addEventListener('click', this.onClickButton.bind(this));
    //   // b.addEventListener("mouseenter", event => {
    //   //   b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border:0px; background: #cccccc;')
    //   // });
    //   // b.addEventListener("mouseleave", event => {
    //   //   b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border:0px;');
    //   // });
    // }
  }
  onClickButton(btn) {
    // console.log(btn.target)
    // if (btn.target.tagName === 'BUTTON') {
    //   let t = btn.target.getAttribute('aria-expanded')
    //   console.log(t)
    // }
    setTimeout(() => {
      let e = document.getElementsByClassName('dropdown-menu clr-button-group-menu clr-popover-content ng-star-inserted')[0];
      if (e !== undefined) {
        let f = e.getElementsByTagName('BUTTON');
        console.log(f)
        for (let j = 0; j < f.length; j++) {
          f[j].setAttribute('style', 'font-size: 12px;color:azure');
        }
      }
    }, 20);


    // else
    //   console.log(e)
  }
  // b.setAttribute('style', 'min-width:1.5rem; height:4vh;padding: 0px;border:transparent;');
  LayoutToCam(id: string, ten: string, el) {
    let new_data = new share_layoutConfigCam();
    let layoutItem: any = this.username;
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
    let c = document.getElementById('ng_' + Id);
    c.style.visibility = 'visible';
    const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    //  for (var i = 0; i < btn_group.length; i++) {
    let a = btn_group[e].getElementsByTagName("CDS-ICON")[0];
    a.setAttribute('style', 'color : white');
    let b = btn_group[e].firstElementChild.getElementsByTagName("BUTTON")[0];
    b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
    b.addEventListener('click', this.onClickButton.bind(this));
    //  console.log(e);
    //  this.refreshbutton(e);
  }
  ListOutHover(e, Id) {
    // this.refreshbutton(e);
    let c = document.getElementById('ng_' + Id);
    c.style.visibility = 'hidden';
  }
  openmodal(id) {


  }
  updateLayout(ev: any) {
    this.modalUpdate.open(ev);
  }
  deletelayout(s: string) {
    // this.modal.openModal();
    this.modalconfirm.open('favorite layout : ' + s);
    this.tenLayout = s;
  }
  onReceiceSignal(e: any) {
    if (e) {
      this.del_record(this.tenLayout);
    }
  }
  showModal() {
    // this.showIt = true;
  }
  closeModal(newName: string) {
    // this.showIt = false;
    // if (newName) this.name = newName;
  }
  modalHit(e) {
    if (e) {
      this.del_record(this.tenLayout);
    }
  }
  onclick(Id) {
    // if (this.ansModal)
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
        }, 500);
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
      // console.log(this.subscription)
      this.subscription.unsubscribe();
    }
  }
  // onDrag(ev, id) {
  //   ev.dataTransfer.setData("id", JSON.stringify(id));
  //   // console.log(ev, id, this.username);
  // }
}
