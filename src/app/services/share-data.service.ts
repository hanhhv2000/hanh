import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import dayjs from 'dayjs';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject,  Subject, Subscription } from 'rxjs';
import { change_icon, dTimeVideo, fileCamList, resize_scr, ShareData, share_layoutConfigCam, spiner_sig, userInformation, video } from './share-data';
import { AppConfigService } from '../services/app-config.service';
import { map, filter } from 'rxjs/operators';
// dayjs.extend(utc);
// dayjs.extend(timezone);
interface MessageInfor {
  type: string;
  dataload: any;
}
// type MessageCallback = (payload: any) => void;
export type MessageCallback<T = any> = (data: T) => void;

@Injectable({
  providedIn: 'root'
})
export class ShareDataService {
  sharedData: ShareData = {
    cols: 0,
    rows: 0,
    dashboard: [],
    playerConfig: [],
    complete: false
  }
  spinerData: spiner_sig = {
    signal: false
  }
  tinhieuData: resize_scr = {
    tinhieu: false
  }
  sigchangeIcon: change_icon = {
    sigchangeicon: false
  }
  // sigchangesidebarCam: change_icon = {
  //   sigchangeicon: false
  // }
  layoutConfigCam: share_layoutConfigCam = {
    cols: 0,
    rows: 0,
    dashboard: [],
    playerConfig: [],
    Name: '',
    Id: '',
    status: false,
    codec: '',
    restream: ''
  }
  userInfo: userInformation = {
    username: '',
    name: "",
    phoneNumber: "",
    email: "",
    orgId: "",
    roleIds: [],
    birthday: "",
    userData: '',
    status: ""
  }
  videos: video = {
    record_id: '',
    tag: '',
    created_time: 0,
    updated_time: 0,
    tagged_time: 0,
    available: false,
    name: '',
    video_id: '',
    url_download: '',
    url_ajax: ''
  }
  filecamlist: fileCamList = {
    cameraId: '', offset: 0, limit: 1000, startTime: 0, endTime: 0
  }
  dateTimeVideo: dTimeVideo = {
    isScrollable: true,
    isDisplayTimePickLabel: true,
    startTime: 12
  }
  tamLayout: any = [];
  popups: any = [];
  popup_id = null;
  popup_data = null;
  private handlerInfor = new BehaviorSubject<MessageInfor | null>(null);// new Subject<MessageInfor>();
  // private data$ = new BehaviorSubject<any>(null);
  transferData(type: string, dataload: any = null) {
    this.handlerInfor.next({ type, dataload });
  }
  subscribe<T>(type: string, callback: MessageCallback<T>): Subscription {
    return this.handlerInfor
      .pipe(filter(message => message?.type === type))
      .pipe(map(message => message?.dataload as T))
      .subscribe(callback);
  }
  private detailSource = new BehaviorSubject<share_layoutConfigCam>(this.layoutConfigCam);
  private detailSig = new BehaviorSubject<spiner_sig>(this.spinerData);
  private detailTinhieu = new BehaviorSubject<resize_scr>(this.tinhieuData);
  private detailPreset = new BehaviorSubject<share_layoutConfigCam>(this.layoutConfigCam);
  currentDetail = this.detailSource.asObservable();
  currentSig = this.detailSig.asObservable();
  currenttinhieu = this.detailTinhieu.asObservable();
  currentPreset = this.detailPreset.asObservable();

  currentPlayingPreset:any = null;
  //currentDetail = new Subject();
  constructor(private toast: ToastrService, private router: Router, private globalConfig: AppConfigService) { }

  //private layoutConfigCam = new <ShareData>this.sharedData
  changeDetail(sharedData: share_layoutConfigCam) {
    this.detailSource.next(sharedData);
  }
  changeSig(sig: spiner_sig) {
    this.detailSig.next(sig);
  }
  changeTinhieu(th: resize_scr) {
    this.detailTinhieu.next(th);
  }
  changePresets(dataPreset: share_layoutConfigCam) {
    this.detailPreset.next(dataPreset);
  }
  convertViToEn(str:string, toUpperCase = false): string {
    str = str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
    str = str.replace(/đ/g, "d");
    // Some system encode vietnamese combining accent as individual utf-8 characters
    str = str.replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, ""); // Huyền sắc hỏi ngã nặng
    str = str.replace(/\u02C6|\u0306|\u031B/g, ""); // Â, Ê, Ă, Ơ, Ư
    str = str.replace(/\s/g, '');
    return toUpperCase ? str.toUpperCase() : str;
  }
  showSuccess(s: string) {
    this.toast.success(s, 'Thông báo', {
      tapToDismiss: true
    });
  }
  showError(s: string) {
    this.toast.error(s, 'Lỗi', {
      tapToDismiss: true
    });
  }
  showWarn(s: string) {
    this.toast.warning(s, 'Thông báo', {
      tapToDismiss: true
    });
  }
  showInfo(s: string) {
    this.toast.info(s, 'Thông báo', {
      tapToDismiss: true
    });
  }
  checkIfAllControlsAreValid(form: FormGroup) {
    let check = true
    Object.keys(form.controls).forEach(key => {
      if (form.controls[key].invalid)
        check = false
    });
    return check;
  }
  async loadExtraWindows(wd: Window, data:any) {
    console.log('popup', JSON.stringify(data))
    let parsedUrl = new URL(wd.location.href);
    let baseUrl = parsedUrl.origin;
    let params = `scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,width=${wd.screen.width},height=${wd.screen.height},left=100,top=100`;

    let id = 'popup_' + this.popups.length
    await (this.globalConfig.isPersistentData ? localStorage : sessionStorage).setItem(id, JSON.stringify(data))
    let item = null;
    if (this.globalConfig.isProd)
      item = {
        id: id,//'popup_' + i,
        popup_window: open(baseUrl + '/dist-ng/index.html', id, params)
      }
    else
      item = {
        id: id,//'popup_' + i,
        popup_window: open(baseUrl + '/preset-popup' + '?id=' + id, id, params)
      }
    this.popups.push(item);
    // console.log(this.popups)

  }
  CloseApp(data:any) {
    let self = this;
   var win = (window as any).nw.Window.get();
    // console.log('win:' + win.location.href);
    // win.on('close', function () {
    //   if (window.location.href.includes('preset-popup')) {
    //     (self.globalConfig.isPersistentData ? localStorage : sessionStorage).removeItem(self.popup_id);
    //     self.popups = self.popups.filter(e => e.id == self.popup_id);
    //   }
    //   win.close(true);
    // })
  }
  formatDate(date:any) {
    const d = dayjs(date);
    if (d.isValid()) {
      return d.format('DD/MM/YYYY - HH:mm:ss');
    } else {
      return '';
    }
  }
  format_Date(date:any) {
    const d = dayjs(date);
    if (d.isValid()) {
      return d.format('DD/MM/YYYY');
    } else {
      return '';
    }
  }
  isJsonString(str:string) {
    try {
      JSON.parse(str);
    } catch (e) {
      return false;
    }
    return true;
  }

  replaceSpace(str:string) {
    return str.replace(/[" "]/g, "")
  }
}
