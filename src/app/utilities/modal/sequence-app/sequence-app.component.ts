import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { share_layoutConfigCam } from '../../../services/share-data';
import { ShareDataService } from '../../../services/share-data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sequence-app',
  templateUrl: './sequence-app.component.html',
  styleUrls: ['./sequence-app.component.css']
})
export class SequenceAppComponent implements OnInit {
  seq = null;
  title: string = 'Thực hiện sequense';
  preset: any = [];
  sequenceList: any = [];
  sequenceApp: any = [];
  subscription: Subscription[] = [];
  time!: number;
  sequenceName!: string;
  content!: string;
  Signal!: string;
  seqApp: boolean = false;
  constructor(private api: ApiService, private loaddata: ShareDataService) {
  }

  ngOnInit(): void {
  }
  ngAfterViewInit() {
    this.subscription.push(this.loaddata.subscribe('deleteSeq', (d: any) => {
      if (d) {
        setTimeout(() => {
          this.refreshFavorite();
        }, 200);
      }
    }))
 
  }
  open() {
    this.seqApp = true;
    this.refreshFavorite();
  }
  async refreshFavorite() {
    this.preset = [];
    const res = await this.api.getAllPreset(1, 50);
    if (res.status == 'OK') {
      for (let i = 0; i < res.data.length; i++) {
        let tam = new share_layoutConfigCam();
        tam.Id = res['data'][i]._id;
        tam.Name = res['data'][i].presetName;
        tam.cols = res['data'][i].mCols;
        tam.rows = res['data'][i].mRows;
        tam.dashboard = res['data'][i].dashboard;
        tam.playerConfig = res['data'][i].playerConfig;
        this.preset.push(tam);
      }
    }

  }
  getdata() {
    this.sequenceApp = [];
    if (this.sequenceName !== undefined) {
      this.preset.forEach((el: any, idx: any) => {
        if (this.sequenceList.indexOf(el.Id) !== -1) {
          this.sequenceApp.push(el);
        }
      })
      let tam = this.dataPreset(this.time, this.sequenceApp);
      this.loaddata.transferData('transferDataPreset', tam);
    }
    else {
      this.loaddata.showInfo('Chưa chọn Sequence để thực hiện!')
    }
  }
  dataPreset(tg: any, data: any): object {
    let item: object = {
      time: tg,
      preset: data
    }
    return item
  }
  onMessageChange(e: any) {
    if (e) {
      this.sequenceList = e.presetList;
      this.time = e.time;
      this.sequenceName = e.sequenceName;
    }
  }
  onClose() {
    this.seqApp = false;
  }
  ngOnDestroy() {
    try {
      if (this.subscription) {
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
    } catch (error) {
    }
  }
}
