import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { ShareData } from '../pages/share-data';

@Injectable({
  providedIn: 'root'
})
export class ShareDataService {
  sharedData: ShareData = {
    cols: 0,
    rows: 0,
    dashboard: [],
    playerConfig: []
  }


  private detailSource = new BehaviorSubject<ShareData>(this.sharedData);
  // currentDetail = this.detailSource.asObservable();
  currentDetail = new Subject();
  constructor() { }

  changeDetail(sharedData: ShareData) {
    this.detailSource.next(sharedData);
  }
}
