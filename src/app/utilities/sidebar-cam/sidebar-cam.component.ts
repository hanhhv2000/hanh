import { AfterViewInit, Component, ElementRef, Input, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ConfirmComponent } from '../confirm/confirm.component';
import { share_layoutConfigCam, spiner_sig, userInformation } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service';
import { XacnhanComponent } from '../modal/xacnhan/xacnhan.component';
import { ClrDialogService } from 'clr-dialog';

declare var window: any;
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
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  username: any = [];
  layout: any = [];
  tenLayout: string = '';
  private subscription: Subscription = new Subscription();
  ShareData: share_layoutConfigCam;
  dialogResult: string;
  box: any;

  //th: spiner_sig;
  constructor(private api: ApiService, private ser: ShareDataService,
    private toast: ToastrService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService) { }
  ngOnInit(): void {
    // if (this.username.length === 0)
    this.refreshFavorite();

  }
  openDialog(s: string) {
    const dialogRef = this._clrDialogService.open(XacnhanComponent, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result.data;
      if (this.dialogResult) {
        this.del_record(this.tenLayout);
      }
    });
  }
  ngAfterViewInit() {
    this.subscription = this.ser.subscribe('UpdateFavoriteLayoutComplete', data => {
      console.log('dataray', data)
      if (data) {
        setTimeout(() => {
          this.refreshFavorite();
        }, 500);
      }

    })
  }
  async refreshFavorite() {
    this.username = [];
    // return new Promise(async resolve => {
    try {
      const res = await this.api.getAllFavorites();
      console.log('favorite', res.data)
      if (res.code === 1) {
        this.username =[];
        res.data.forEach(d => {
          // let tam = new share_layoutConfigCam();
          const tam = {
            Id: d.favoriteId,
            Name: d.favoriteName,
            cols: d.maxCols,
            rows: d.maxRows,
            dashboard: this.checkisJson(d.dashboard) === false ? '' : JSON.parse(d.dashboard),
            playerConfig: this.checkisJson(d.playerConfig) === false ? '' : JSON.parse(d.playerConfig),
          }
          this.username.push(tam);
        })
        this.username.sort((a, b) => (a.Name.toUpperCase() > b.Name.toUpperCase()) ? 1 : ((b.Name.toUpperCase() > a.Name.toUpperCase()) ? -1 : 0));

        // resolve(true);
        // console.log('username', this.username)
      }
    } catch (err) {
      this.ser.showError('Lỗi load data')

    }

    // });

  }
  checkisJson(str): boolean {
    let kq = true;
    try {
      JSON.parse(str);
    } catch (e) {
      kq = false;
    }
    return kq;
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));

  }
  refreshbutton() {
    const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    for (var i = 0; i < btn_group.length; i++) {
      let a = btn_group[i].getElementsByTagName("CDS-ICON")[0];
      a.setAttribute('style', 'color : white');
      let b = btn_group[i].firstElementChild.getElementsByTagName("BUTTON")[0];
      b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
      b.addEventListener('click', this.onClickButton.bind(this));
    }
  }
  onClickButton(btn) {
    setTimeout(() => {
      let e = document.getElementsByClassName('dropdown-menu clr-button-group-menu clr-popover-content ng-star-inserted')[0];
      if (e !== undefined) {
        let f = e.getElementsByTagName('BUTTON');
        // console.log(f)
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
    // this.ser.transferData('statusT', false);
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
        break;
      }
    }
    //console.log(new_data);
    this.ser.transferData('Layout', new_data);
    this.ser.transferData('playersStatus', '');

    //Đang chọn play preset này, lưu lại
    this.ser.currentPlayingPreset = new_data;
    console.log('Playing preset',this.ser.currentPlayingPreset)
  }
  onMouseDown(e: MouseEvent) {
    if (e.detail > 1) e.preventDefault();
  }
  ListOnHover(e, Id) {
    let c = document.getElementById('ng_' + Id);
    c.style.visibility = 'visible';
    const btnGrp = document.getElementsByTagName('CLR-BUTTON-GROUP');
    if (btnGrp.length > 0) {
      for (let i = 0; i < btnGrp.length; i++) {
        const b = btnGrp[i].firstElementChild.getElementsByTagName("BUTTON")[0];
        b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none; background-color: transparent !important');
        b.addEventListener('click', this.onClickButton.bind(this));
        const c = b.getElementsByTagName("cds-icon")[0];
        c.setAttribute('title', 'Chọn...');
      }
    }
    // }, 100);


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
    console.log('s', s)
    this.openDialog('favorite layout : ' + s);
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
    // console.log(Id)
  }
  receiveChildData(e) {
    if (e) {
      this.del_record(this.tenLayout);
    }
  }
  async del_record(LayoutName: string) {
    // let tam: boolean = false;
    try {
      const res = await this.api.deleteFavorite(LayoutName);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công!');
        this.ser.transferData('DeleteFavoriteSuccess', true);
        // this.username = [];
        setTimeout(() => {
          this.refreshFavorite();
        }, 200);

      }
      else
        this.ser.showWarn('Xóa không thành công!');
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

  Popup(data: any) {
    this.ser.loadExtraWindows(window, data);
  }
  Close(file) {
    this.ser.CloseApp(file);
  }
}
