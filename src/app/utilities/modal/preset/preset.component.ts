import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ClrWizard } from '@clr/angular';
import { ApiService } from 'app/services/api.service';
import { ToastrService } from 'ngx-toastr';
import { Observable, Subject, Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { ConfirmOptions, Preset, share_layoutConfigCam, User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { AuthService } from 'src/app/services/auth.service';
import { DialogService } from 'src/app/services/dialog.service';
//import { Wizard } from 'clarity-angular';
interface PresetOptions {
  time?: any;
  preset?: any;
}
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
  @Output() onOK: EventEmitter<User> = new EventEmitter<User>();
  // private optionsSubject$: Subject<ConfirmOptions> = new Subject<ConfirmOptions>();
  // options$: Observable<ConfirmOptions> = this.optionsSubject$.asObservable();
  comic = null;
  username: any = [];
  item: any = [];
  name: any;
  subscription: Subscription;
  // selected: any = [];
  presetId: any = [];
  loading: boolean = false;

  // options$: Observable<ConfirmOptions>;

  constructor(private dialogService: DialogService,
    private auth: AuthService,
    private loaddata: ShareDataService,
    private toast: ToastrService,
    private ser: ShareDataService,
    private api: ApiService) {
    // this.options$ = this.dialogService.options$;
  }
  // constructor() { }

  ngOnInit(): void {
    //this.refresh_userInfor();
    // this.subscription = this.ser.subscribe("transferStopPreset", () => {

    // });
    this.refreshFavorite();
  }

  async refreshFavorite() {
    this.loading = true;
    this.username = [];

    const res = await this.api.getAllFavorites();
    console.log(res);
    if (res.data !== undefined) {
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
    }

    this.loading = false;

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
    // console.log(this.username);
    // setTimeout(() => {
    //   this.refreshbutton();
    // }, 200);

  }
  getdata() {
    // console.log(this.name);
    // console.log(this.item);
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
  // close() {
  //   this.show = false;
  // }

  // onKeyPress(event) {
  //   if (event.keyCode === 13) {
  //     this.onOK.emit(this.user);
  //   }
  // }

  // onSubmit() {
  //   this.onOK.emit(this.user);
  // }
  // deleteOrder() {

  // }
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

  // open() {
  //   this._open = !this.open;
  // }

  // doCustomClick(buttonType: string): void {
  //   if (buttonType === 'custom-next') {
  //     console.log('yes')
  //     this.stepTwoYes = true;
  //     this.stepTwoNo = false;
  //   } else {
  //     console.log('no')
  //     this.stepTwoYes = false;
  //     this.stepTwoNo = true;
  //   }
  //   setTimeout(() => {
  //     this.wizard.next();
  //   });
  // }

}
