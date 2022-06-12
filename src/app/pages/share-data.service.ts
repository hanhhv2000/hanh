import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, map, Subject, Subscription } from 'rxjs';
import { change_icon, resize_scr, ShareData, share_layoutConfigCam, spiner_sig, userInformation } from '../pages/share-data';

interface MessageInfor {
  type: string;
  dataload: any;
}
type MessageCallback = (payload: any) => void;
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
    status: false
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
  tamLayout: any = [];
  private handlerInfor = new Subject<MessageInfor>();

  transferData(type: string, dataload: any = null) {
    this.handlerInfor.next({ type, dataload });
  }
  subscribe(type: string, callback: MessageCallback): Subscription {
    return this.handlerInfor
      .pipe(filter(message => message.type === type))
      .pipe(map(message => message.dataload))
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
  //currentDetail = new Subject();
  constructor() { }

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
  changePresets(dataPreset:share_layoutConfigCam ){
    this.detailPreset.next(dataPreset);
  }
  
}
