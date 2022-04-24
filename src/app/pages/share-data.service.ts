import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ShareData } from '../pages/share-data';

@Injectable({
  providedIn: 'root'
})
export class ShareDataService {
  sharedData: ShareData  = {
    cols: 0,
    rows:0,
    dashboard:[], 
    playerConfig:[]
 }


  private detailSource = new BehaviorSubject<ShareData>(this.sharedData);
  currentDetail = this.detailSource.asObservable();
  constructor() { }
  
  changeDetail(sharedData: ShareData) {
    this.detailSource.next(sharedData);
  }
}
