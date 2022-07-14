import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { Preset, User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
import { baseStyles } from '@cds/core/internal';
import { html, LitElement } from 'lit';
import "@cds/core/alert/register";
import "@cds/core/button/register";
import "@cds/core/modal/register";
import "@cds/core/tag/register";

@Component({
  selector: 'app-listpreset',
  templateUrl: './listpreset.component.html',
  styleUrls: ['./../preset/preset.component.css', './listpreset.component.css']
})
export class ListpresetComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  @Output() onOK: EventEmitter<User> = new EventEmitter<User>();
  @Output() msg = new EventEmitter<any>();
  // private optionsSubject$: Subject<ConfirmOptions> = new Subject<ConfirmOptions>();
  // options$: Observable<ConfirmOptions> = this.optionsSubject$.asObservable();
  lst = null;
  username: any = [];
  item: string[];
  time: any;
  ten: string;
  max: number = 3600;
  min: number = 5
  subscription: Subscription;
  shape: string;

  //options$: Observable<ConfirmOptions>;

  constructor(
    private auth: AuthService,
    private toast: ToastrService,
    private api: ApiService,
    private cvTen: ShareDataService
  ) {
  }
  ngOnInit(): void {

  }
  title: string;
  chuoi = 'Preset sẽ được cấu hình';
  btn_title: string;
  show = false;
  selected = [];
  // user: User;
  prt: Preset;
  message = '';
  items: any;
  shapeTitle: string;
  open(prt: Preset) {

    this.lst = 'tttttttttttttttttttt';
    this.title = prt.title;
    this.btn_title = prt.btn_title;
    this.shape = prt.shape;
    this.shapeTitle = prt.shapeTitle;
    this.prt = Object.create(prt); // clone the user (we don't want to modify the original in the dialog)
    // console.log(prt);
    if (prt.time !== 0) {
      this.items = prt;
      this.ten = prt['data'].sequenceName;
      this.time = prt.time;
    }
    else {
      this.time = 10;
      this.ten = '';
      this.items = '';
    }
    setTimeout(() => {
      if (this.autofocus) {
        this.autofocus.setFocus();
      }
    }, 0.1);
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


  }
  async savedataSequence() {
    let str = '';
    if (this.ten === undefined || this.ten === null || this.item.length === 0 || this.time === null) {
      this.toast.info('Chưa nhập thời gian hoặc chưa chọn Layout!', 'Thông báo', {
        tapToDismiss: true
      });
      this.lst = 'a';
    }
    else {
      if (this.prt['data'].length === 0)
        str = this.cvTen.convertViToEn(this.ten, false);
      else
        str = this.prt['data'].sequenceId
      // console.log(this.prt );
      try {
        const res = await this.api.createUpdateSequence(str, this.ten, '', '', parseInt(this.time), this.item);
        //console.log(res);
        if (res.code === 1) {
          this.toast.success(this.title + ' thành công !', 'Thông báo', {
            tapToDismiss: true
          });
          this.msg.emit(true);
        }
        else
          this.toast.info(this.title + ' không thành công!', 'Thông báo', {
            tapToDismiss: true
          });
      }
      catch (err) {
        this.toast.error('Lỗi :' + err, 'Lỗi', {
          tapToDismiss: true
        });
      }
      this.lst = null;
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

  }
  static get styles() {
    return [baseStyles];
  }
  // render() {
  //   return this.hasAttribute('cds-layout')
  //     ? html`<slot></slot>`
  //     : html`<div cds-layout="horizontal gap:xs align:right"><slot></slot></div>`;
  // }
  // connectedCallback() {
  //   super.connectedCallback();
  //   this.setAttribute('slot', 'modal-actions');
  // }

}

