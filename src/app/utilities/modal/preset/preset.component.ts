import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import {  Subscription } from 'rxjs';
import { ConfirmOptions, share_layoutConfigCam } from '../../../services/share-data';
import { AuthService } from '../../../services/auth.service';
import { ShareDataService } from '../../../services/share-data.service';
import { ApiService } from '../../../services/api.service';


const CACHE_ITEM_NAME = 'userInfo';
@Component({
  selector: 'app-preset',
  templateUrl: './preset.component.html',
  styleUrls: ['./preset.component.css']
})
export class PresetComponent implements OnInit {
  readonly DEFAULT_OPTIONS: ConfirmOptions = {
    acceptText: 'Ok',
    cancelText: 'Cancel',
    acceptType: 'primary',
  };
  @Input() itemRefresh?: boolean;

  comic: any = null;
  username: any = [];
  item: any = [];
  name: any;
  private subscription: Subscription[] = [];
  presetId: any = [];
  loading: boolean = false;
  openModal: boolean = false;
  userInfo: any = [];

  constructor(private auth: AuthService,
    private loaddata: ShareDataService,
    private toast: ToastrService,
    private ser: ShareDataService,
    private api: ApiService) {
  }

  ngOnInit(): void {
    const cachedUserInfo: any = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = JSON.parse(cachedUserInfo);
    this.refreshFavorite();
  }

  open_Modal() {
    this.openModal = true;
  }
  async refreshFavorite() {
    this.loading = true;
    this.username = [];
    try {
      const res = await this.api.getPresetFromUserId(this.userInfo.userId);
      if (res.status == 'OK') {
        for (let i = 0; i < res.data.length; i++) {
          let tam = new share_layoutConfigCam();
          tam.Id = res['data'][i]._id;
          tam.Name = res['data'][i].presetName;
          tam.cols = res['data'][i].mCols;
          tam.rows = res['data'][i].mRows;
          tam.dashboard = res['data'][i].dashboard;
          tam.playerConfig = res['data'][i].playerConfig;
          this.username.push(tam);
        }
        this.username.sort((a: any, b: any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
      }
      this.loading = false;
    } catch (er) {
      console.log('Lỗi :', er);
      this.loading = false;
    }

  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo?.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
    }
    this.username.sort((a: any, b: any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
  }
  getdata() {
    if (this.name === undefined || this.name === null || this.item.length === 0) {
      this.toast.info('Chưa nhập thời gian hoặc chưa chọn Layout!');
      this.comic = 'a';
    }
    else {
      let tam = this.dataPreset(this.name, this.item);
      this.loaddata.transferData('transferDataPreset', tam);
      this.comic = null;
    }
  }
  dataPreset(tg: any, data: any): object {
    let item: object = {
      time: tg,
      preset: data
    }

    return item
  }
  onMessageChange(item: any) {
    this.item = [];
    this.item = item;
    console.log(this.item);
  }
  onClose() {
    this.openModal = false;
  }


  closeModal() {
    this.openModal = false;
  }
  ngAfterViewInit() {
    this.subscription.push(this.ser.subscribe('UpdatePresetLayoutComplete', data => {
      if (data) {
        setTimeout(() => {
          this.refreshFavorite();
        }, 300);
      }
    }))
     this.subscription.push(this.ser.subscribe("DeletePreset", (msg: any) => {
      if (msg) {
        setTimeout(() => {
          this.refreshFavorite();
        }, 300);
      }
    }));
  }
  ngOnChanges(changes: SimpleChanges) {
    for (const propName in changes) {
      if (changes.hasOwnProperty(propName)) {
        if (propName == 'itemRefresh' && changes[propName].currentValue) {
          const temp = changes[propName].currentValue;
          if (temp) {
            this.refreshFavorite();
          };
        }
      }
    }
  }
  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.forEach(subscription => { subscription.unsubscribe() });
    }
  }
}
