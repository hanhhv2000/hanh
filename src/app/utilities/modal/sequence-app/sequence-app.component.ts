import { Component, OnInit } from '@angular/core';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
const CACHE_ITEM_NAME = 'userInfo';
@Component({
  selector: 'app-sequence-app',
  templateUrl: './sequence-app.component.html',
  styleUrls: ['./sequence-app.component.css']
})
export class SequenceAppComponent implements OnInit {
  seq = null;
  title = 'Thực hiện sequense';
  preset = [];
  sequenceList = [];
  sequenceApp = [];
  time: number;
  sequenceName: string;
  content: string;
  Signal: string;
  seqApp: boolean = false;
  userInfo: any = [];
  constructor(private api: ApiService, private loaddata: ShareDataService) {
  }

  ngOnInit(): void {
    const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = JSON.parse(cachedUserInfo);
  }
  open() {
    this.seqApp = true;
    this.refreshPreset();
  }
  async refreshPreset() {
    this.preset = [];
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
        this.preset.push(tam);
      }
    }

  }
  getdata() {
    if (this.sequenceName !== undefined) {
      const result = this.preset.filter(item => this.sequenceList.includes(item.Id));
      if (result.length > 0) {
        let tam = this.dataPreset(this.time, result);
        this.loaddata.transferData('transferDataPreset', tam);
      }
    }
    else {
      this.loaddata.showInfo('Chưa chọn Sequence để thực hiện!')
    }
  }
  dataPreset(tg, data): object {
    let item: object = {
      time: tg,
      preset: data
    }
    return item
  }
  onMessageChange(e: any) {
    console.log('e', e)
    if (e) {
      this.sequenceList = e.presetList;
      this.time = e.time;
      this.sequenceName = e.sequenceName;
    }
  }
  onClose() {
    this.seqApp = false;
  }
}
