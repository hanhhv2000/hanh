import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ClrWizard } from '@clr/angular';
import { ApiService } from 'app/services/api.service';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subject, Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { ConfirmOptions, Preset, share_layoutConfigCam, User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { AuthService } from 'src/app/services/auth.service';
import { DialogService } from 'src/app/services/dialog.service';

interface PresetOptions {
  time?: any;
  preset?: any;
}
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
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
   @Input() itemRefresh: boolean ;
  // @Output() onOK: EventEmitter<User> = new EventEmitter<User>();
  
  comic = null;
  username: any = [];
  item: any = [];
  name: any;
   private subscription: Subscription[] = [];
  presetId: any = [];
  loading: boolean = false;
  openModal: boolean = false;
  userInfo:any=[];

  constructor(private dialogService: DialogService,
    private auth: AuthService,
    private loaddata: ShareDataService,
    private toast: ToastrService,
    private ser: ShareDataService,
    private api: ApiService) {
  }

  ngOnInit(): void {
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = JSON.parse(cachedUserInfo);
    this.refreshFavorite();
  }

  open_Modal() {
    this.openModal = true;
  }
  async refreshFavorite() {
    this.loading = true;
    this.username = [];
    try{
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
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
    this.loading = false;
  }catch(er){
      console.log('Lỗi :',er );
      this.loading = false;
  }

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
  dataPreset(tg, data): object {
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
   onClose(){
     this.openModal = false;
  }
  
  getAcceptClass(acceptType: string): string {
    const classMap = {
      primary: 'btn-primary',
      success: 'btn-success',
      warning: 'btn-warning',
      danger: 'btn-danger',
    };
    return classMap[acceptType];
  }

  close(value: boolean) {
    this.dialogService.close(value);
  }
  @ViewChild('wizard') wizard: ClrWizard;
  stepTwoYes: boolean = false;
  stepTwoNo: boolean = false;
  _open: boolean = false;
  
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
}
