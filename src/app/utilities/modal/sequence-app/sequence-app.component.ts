import { Component, Inject, OnInit } from '@angular/core';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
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
  constructor(private api: ApiService, private loaddata: ShareDataService,
    private toast: ToastrService,
    @Inject(CLR_DIALOG_DATA) public data,
    public dialogRef: ClrDialogRef<SequenceAppComponent>) {
    this.content = data.content;
    // if (this.content) {
    //   this.getdata();
    // }
  }

  ngOnInit(): void {
    this.refreshFavorite();
  }
  open() {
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
    // console.log(this.preset);

  }
  getdata() {
    this.sequenceApp = [];
    if (this.sequenceName !== undefined) {
      this.preset.forEach((el, idx) => {
        if (this.sequenceList.includes(el.Id)) {
          this.sequenceApp.push(el);
        }
      })
      let tam = this.dataPreset(this.time, this.sequenceApp);
      this.loaddata.transferData('transferDataPreset', tam);
      //this.seq = null;
      // this.Signal = 'false';
    }
    else {
      this.toast.info('Chưa chọn Sequence để thực hiện!', 'Thông báo', {
        tapToDismiss: true
      });
      // this.Signal = 'true';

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
    // console.log(e);
    if (e) {
      this.sequenceList = e.favoriteList;
      this.time = e.time;
      this.sequenceName = e.sequenceName;
      // console.log(this.sequenceName);
    }
    // console.log(this.sequenceName);

  }
}
