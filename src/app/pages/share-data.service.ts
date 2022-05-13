import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { resize_scr, ShareData, spiner_sig } from '../pages/share-data';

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
    tin_hieu: false
  }

  private detailSource = new BehaviorSubject<ShareData>(this.sharedData);
  private detailSig = new BehaviorSubject<spiner_sig>(this.spinerData)
  private detailTinhieu = new BehaviorSubject<resize_scr>(this.tinhieuData)
  // currentDetail = this.detailSource.asObservable();
  currentDetail = new Subject();
  constructor() { }

  changeDetail(sharedData: ShareData) {
    this.detailSource.next(sharedData);
  }
}
