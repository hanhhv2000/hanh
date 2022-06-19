import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { Preset, User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-listpreset',
  templateUrl: './listpreset.component.html',
  styleUrls: ['./../preset/preset.component.css']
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
  shape :string;

  //options$: Observable<ConfirmOptions>;

  constructor(
    private auth: AuthService,
    private toast: ToastrService,
    private api: ApiService,
    private cvTen: ShareDataService


  ) {
  }
  // constructor() { }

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
  open(prt: Preset) {
    this.lst = 'tttttttttttttttttttt';
    this.title = prt.title;
    this.btn_title = prt.btn_title;
    this.shape = prt.shape;
    this.prt = Object.create(prt); // clone the user (we don't want to modify the original in the dialog)
    // console.log(prt);
    if (prt !== null) {
      this.items = prt;
      this.ten = prt['data'].sequenceName;
      this.time = parseInt(prt['data'].time);
    }
    // else
    // this.shape ='storage';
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

    // console.log(str);
    if (this.ten === undefined || this.ten === null || this.item.length === 0 || this.time === null) {
      this.toast.info('Chưa nhập thời gian hoặc chưa chọn Layout!');
      this.lst = 'a';
    }
    else {

      let str = this.cvTen.convertViToEn(this.ten, false);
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
  // convertViToEn(str, toUpperCase = false): string {
  //   str = str.toLowerCase();
  //   str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
  //   str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
  //   str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
  //   str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
  //   str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
  //   str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
  //   str = str.replace(/đ/g, "d");
  //   // Some system encode vietnamese combining accent as individual utf-8 characters
  //   str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); // Huyền sắc hỏi ngã nặng
  //   str = str.replace(/\u02C6|\u0306|\u031B/g, ""); // Â, Ê, Ă, Ơ, Ư
  //   str = str.replace(/\s/g, '');
  //   return toUpperCase ? str.toUpperCase() : str;
  // }
}
