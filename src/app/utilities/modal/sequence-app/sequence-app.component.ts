import { Component, Inject, OnInit } from '@angular/core';
// import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
// import { ToastrService } from 'ngx-toastr';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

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
  seqApp:boolean = false;
  constructor(private api: ApiService, private loaddata: ShareDataService ) {   
  }

  ngOnInit(): void {
    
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
      // this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
    // if (res.code === 1) {
    //   for (let i = 0; i < res['data'].length; i++) {
    //     let tam = new share_layoutConfigCam();
    //     tam.Id = res['data'][i].favoriteId;
    //     tam.Name = res['data'][i].favoriteName;
    //     tam.cols = res['data'][i].maxCols;
    //     tam.rows = res['data'][i].maxRows;
    //     tam.dashboard = JSON.parse(res['data'][i].dashboard);
    //     tam.playerConfig = JSON.parse(res['data'][i].playerConfig);
    //     this.preset.push(tam);
    //   }
    // }
  }
  getdata() {
    this.sequenceApp = [];
    if (this.sequenceName !== undefined) {
      this.preset.forEach((el, idx) => {
        console.log('el',el)
        // if (this.sequenceList.includes(el.Id)) {
     if(this.sequenceList.indexOf(el.Id) !== -1){  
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
  dataPreset(tg, data): object {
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
  onClose(){
     this.seqApp = false;
  }
}
