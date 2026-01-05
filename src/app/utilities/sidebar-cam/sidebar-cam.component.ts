import { AfterViewInit, Component, ElementRef, Input, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
// import { ConfirmComponent } from '../confirm/confirm.component';
// import { share_layoutConfigCam, spiner_sig, userInformation } from 'src/app/pages/share-data';
// import { ShareDataService } from 'src/app/pages/share-data.service';
// import { ApiService } from 'src/app/services/api.service';
import { Subscription } from 'rxjs';
import { share_layoutConfigCam } from '../../services/share-data';
import { ApiService } from '../../services/api.service';
import { ShareDataService } from '../../services/share-data.service';
import { AuthService } from '../../services/auth.service';
import { XacnhanComponent } from '../../shared/components/xacnhan/xacnhan.component';
// import { ToastrService } from 'ngx-toastr';
// import { AuthService } from 'src/app/services/auth.service';
// import { PresetAppComponent } from '../modal/preset-app/preset-app.component';
// import { SequenceComponent } from '../modal/sequence/sequence.component';
// import { SequenceAppComponent } from '../modal/sequence-app/sequence-app.component';
// import { PresetComponent } from '../modal/preset/preset.component';
// import { XacnhanComponent } from 'app/shared/components/xacnhan/xacnhan.component';
// import { XacnhanComponent } from '../modal/xacnhan/xacnhan.component';

declare var window: any;
const CACHE_ITEM_NAME = 'userInfo';
@Component({
  selector: 'app-sidebar-cam',
  templateUrl: './sidebar-cam.component.html',
  styleUrls: ['./sidebar-cam.component.css']
})
export class SidebarCamComponent implements OnInit {
  @Input() height: number=0;
  // @ViewChild('presetModal') presetModal!: PresetAppComponent;
  // @ViewChild('presetModalList') presetModalList!: PresetComponent;
  // @ViewChild('sequence') sequence!: SequenceComponent;
  // @ViewChild('sequenceAppRun') sequenceAppRun!: SequenceAppComponent;
  @ViewChild('xacnhanApp') xacnhanApp!: XacnhanComponent;
  username: any = [];
  layout: any = [];
  tenLayout: string = '';
  private subscription: Subscription[] = [];
  // ShareData: share_layoutConfigCam
  dialogResult: string='';
  box: any;
  root: any = [];
  lst: any = [];
  isModalOpen = false;
  userInfo: any = [];
  title = '';
  shapeTitle = '';
  refreshList: boolean = false;
  presetData: any = {};
  rootDirectory: any[] = [
    {
      name: "Quản lý Preset",
      icon: "folder",
      expanded: false,
      files: [
        {
          icon: "calendar",
          name: "Thêm Preset",
          active: false
        },
        {
          icon: "line-chart",
          name: "Thông tin Preset",
          active: false
        },
      ]
    },
    {
      name: "Quản lý Sequence",
      icon: "folder",
      expanded: false,
      files: [
        {
          icon: "line-chart",
          name: "Thông tin Sequence",
          active: false
        },
        {
          icon: "dashboard",
          name: "Thực hiện Sequence",
          active: false
        },
      ]
    },

  ];

  constructor(private api: ApiService,
    private ser: ShareDataService,
    private auth: AuthService) { }
  ngOnInit(): void {
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = cachedUserInfo?JSON.parse(cachedUserInfo): null;
    // setTimeout(() => {
    //   this.refreshFavorite();
    // }, 300);
  }

  ngAfterViewInit() {
    this.subscription.push(this.ser.subscribe('UpdatePresetLayoutComplete', data => {
      // if (data) {
      //   setTimeout(() => {
      //     this.refreshFavorite();
      //   }, 300);
      // }
    }))
    
  }
  // async refreshFavorite() {
  //   try {
  //     const res = await this.api.getPresetFromUserId(this.userInfo.userId);
  //     console.log('res111',res);
  //     if (res.status === 'OK') {
  //       this.username = [];
  //       res.data.forEach((d:any) => {
  //         const tam = {
  //           Id: d._id,
  //           Name: d.presetName,
  //           cols: d.mCols,
  //           rows: d.mRows,
  //           dashboard: d.dashboard,
  //           playerConfig: d.playerConfig,
  //         }
  //         this.username.push(tam);
  //       })
  //       this.username.sort((a:any, b:any) => (a.Name.toUpperCase() > b.Name.toUpperCase()) ? 1 : ((b.Name.toUpperCase() > a.Name.toUpperCase()) ? -1 : 0));
  //       let presetDir = this.rootDirectory.find(dir => dir.name === "Quản lý Preset");
  //       if (presetDir) {
  //         if (!presetDir.files) presetDir.files = [];
  //         const existing = presetDir.files.find((f:any) => f.name === "Danh sách Preset");
  //         if (existing) {
  //           existing.files = this.username;
  //         } else {
  //           presetDir.files.push({
  //             name: "Danh sách Preset",
  //             expanded: true,
  //             icon: 'folder',
  //             files: this.username
  //           });
  //         }
  //       }
  //     }

  //   } catch (err) {
  //     this.ser.showWarn('Lỗi load data');
  //   }

  // }
  checkisJson(str:string): boolean {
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
    let data: any = this.auth.userInfo?.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a:any, b:any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));

  }
  refreshbutton() {
    const btn_group = document.getElementsByTagName("CLR-BUTTON-GROUP");
    for (var i = 0; i < btn_group.length; i++) {
      let a = btn_group[i].getElementsByTagName("CDS-ICON")[0];
      a.setAttribute('style', 'color : white');
      let b =  btn_group[i].firstElementChild?.getElementsByTagName("BUTTON")[0];
      b?.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none;');
      b?.addEventListener('click', this.onClickButton.bind(this));
    }
  }
  onClickButton(btn:any) {
    setTimeout(() => {
      let e = document.getElementsByClassName('dropdown-menu clr-button-group-menu clr-popover-content ng-star-inserted')[0];
      if (e !== undefined) {
        let f = e.getElementsByTagName('BUTTON');
        for (let j = 0; j < f.length; j++) {
          f[j].setAttribute('style', 'font-size: 12px;color:azure');
        }
      }
    }, 20);
  }
  LayoutToCam(id: string, ten: string, el:any) {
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
    this.ser.transferData('Layout', new_data);
    this.ser.transferData('playersStatus', '');
    this.ser.currentPlayingPreset = new_data==null?new_data:null;
  }
  onMouseDown(e: MouseEvent) {
    if (e.detail > 1) e.preventDefault();
  }
  ListOnHover(e:any, Id:any) {
    // let c = document.getElementById('ng_' + Id);
    // c.style.visibility = 'visible';
    // const btnGrp = document.getElementsByTagName('CLR-BUTTON-GROUP');
    // if (btnGrp.length > 0) {
    //   for (let i = 0; i < btnGrp.length; i++) {
    //     const b = btnGrp[i].firstElementChild.getElementsByTagName("BUTTON")[0];
    //     b.setAttribute('style', 'min-width:1.8rem;padding: 0px;border: none;outline: none; background-color: transparent !important');
    //     b.addEventListener('click', this.onClickButton.bind(this));
    //     const c = b.getElementsByTagName("cds-icon")[0];
    //     c.setAttribute('title', 'Chọn...');
    //   }
    // }
  }
  ListOutHover(e:any, Id:any) {

    // let c = document.getElementById('ng_' + Id);
    // c.style.visibility = 'hidden';
  }
  updateLayout(ev: any) {
    ev['title'] = 'Cập nhật preset';
    ev['shapeTitle'] = 'wrench';
    // this.presetModal.openModal(ev['title'], ev);
  }
  deletelayout(s: string) {
    this.tenLayout = s;
    this.xacnhanApp.open(s);
  }
  onDeleteConfirm(e: any) {
    // this.deletePreset(e.Id, e.Name);
  }
  // async deletePreset(Id: string, Name: string) {
  //   try {
  //     const res = await this.api.deletePreset(Id);
  //     if (res.status == 'OK') {
  //       this.ser.showSuccess('Đã xoá preset : ' + Name + ' thành công!');
  //       this.refreshFavorite();
  //       this.refreshList = true;
  //     }
  //   } catch (e:any) {
  //     this.ser.showError(e.response.data?.message);
  //   }
  // }

  receiveChildData(e:any) {
    if (e) {
      this.del_record(this.tenLayout);
    }
  }
  async del_record(LayoutName: string) {
    try {
      const res = await this.api.deleteFavorite(LayoutName);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công!');
        this.ser.transferData('DeleteFavoriteSuccess', true);
        setTimeout(() => {
          // this.refreshFavorite();
        }, 200);
      }
      else
        this.ser.showWarn('Xóa không thành công!');
    }
    catch (err) {
      this.ser.showError('Lỗi :' + err);
    }
  }
  // async save_layout(chuoi: any, ten: string) {
  //   try {
  //     const { userId, name, phoneNumber, email, orgId, roleIds, birthday, status, } = this.auth.userInfo;
  //     const res = await this.api.createOrUpdateUser(userId, name, phoneNumber, email, orgId, roleIds, birthday, JSON.stringify(chuoi), status);
  //     if (res.code === 1) {
  //       this.ser.showSuccess('Xóa Layout thành công!');
  //       this.get_userData();
  //       this.username = [];
  //       setTimeout(() => {
  //         this.refresh_userInfor();
  //       }, 1000);
  //     }
  //     else {
  //       this.ser.showInfo('Không xóa được layout !');
  //     }
  //   } catch (err) {
  //     this.ser.showError('Lỗi xóa Layout :' + err);
  //   }
  // }
  // private async get_userData() {
  //   try {
  //     const res = await this.api.getUserByUsername(this.auth.userInfo.userId);
  //     if (res.code === 1) {
  //       this.auth.replaceUserDataInCache(res.data.userData);
  //     } else {
  //       this.ser.showInfo('Không tải được user !');
  //     }
  //   } catch (err) {
  //   }
  // }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }

  Popup(data: any) {
    this.ser.loadExtraWindows(window, data);
  }
  Close(file:any) {
    this.ser.CloseApp(file);
  }
  nodeExpandedChange(e:any, direct:any) {
    if (e) {
      direct.icon = 'folder-open';
    } else
      direct.icon = 'folder';
  }
  nodeExpandedChange_(e:any, direct:any) {
    if (e) {
      direct.icon = 'folder-open';
    } else
      direct.icon = 'folder';
  }
  openFilePreset(directoryName: any, file: any) {
    this.rootDirectory.forEach(r => {
      r.files.forEach((d:any) => {
        d.active = false;
      })
    })
    file.active = true;
    switch (file.name) {
      // case 'Thêm Preset':
      //   this.lst = new share_layoutConfigCam();
      //   let tam = {
      //     Id: '',
      //     Name: '',
      //     dashboard: [],
      //     playerConfig: [],
      //     title: 'Thêm preset',
      //     shapeTitle: 'plus-circle',
      //   }
      //   this.presetModal.openModal(tam.title, tam);
      //   break;

      // case 'Thông tin Preset':
      //   this.presetModalList.open_Modal();
      //   break;
      // case 'Thông tin Sequence':
      //   this.sequence.showModalSequence();
      //   break;
      // case 'Thực hiện Sequence':
      //   this.sequenceAppRun.open();
      //   break;

    }

  }

}
