import { Component, OnInit } from '@angular/core';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-sequence-app',
  templateUrl: './sequence-app.component.html',
  styleUrls: ['./../preset/preset.component.css']
})
export class SequenceAppComponent implements OnInit {
  seq = null;
  title = 'sequence';
  preset = [];
  sequenceList = [];
  sequenceApp = [];
  time: number;
  sequenceName: string;
  constructor(private api: ApiService, private loaddata: ShareDataService) { }

  ngOnInit(): void {
    //  console.log('asgdfh')
    this.refreshFavorite();
  }
  open() {
    // this.show = true;
    // console.log('asgdfh');
    this.seq = 't';

  }
  async refreshFavorite() {
    this.preset = [];
    const res = await this.api.getAllFavorites();

    if (res['data'] !== undefined) {
      for (let i = 0; i < res['data'].length; i++) {
        let tam = new share_layoutConfigCam();
        tam.Id = res['data'][i].favoriteId;
        tam.Name = res['data'][i].favoriteName;
        tam.cols = res['data'][i].maxCols;
        tam.rows = res['data'][i].maxRows;
        tam.dashboard = JSON.parse(res['data'][i].dashboard);
        tam.playerConfig = JSON.parse(res['data'][i].playerConfig);
        this.preset.push(tam);
      }

    }
    console.log(this.preset);

  }
  getdata() {

    this.preset.forEach((el, idx) => {
      //   console.log(el);
      if (this.sequenceList.includes(el.Id)) {
        //let idx = this.username.indexOf(el.Id);
        // this.selected.push(this.preset[idx]);
        this.sequenceApp.push(el);
      }
    })
    console.log(this.sequenceApp);
    let tam = this.dataPreset(this.time, this.sequenceApp);
    this.loaddata.transferData('transferDataPreset', tam);
    this.seq = null;
    //}
  }
  dataPreset(tg, data): object {
    let item: object = {
      time: tg,
      preset: data
    }

    return item
  }
  onMessageChange(e: any) {
    console.log(e);
    if (e) {
      this.sequenceList = e.favoriteList;
      this.time = e.time;
      this.sequenceName = e.sequenceName;
      // console.log(t);
    }
  }
}
