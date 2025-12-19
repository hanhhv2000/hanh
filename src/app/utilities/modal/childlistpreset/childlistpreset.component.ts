//import { assertNotNull } from '@angular/compiler/src/output/output_ast';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-childlistpreset',
  templateUrl: './childlistpreset.component.html',
  styleUrls: ['./childlistpreset.component.css']
})
export class ChildlistpresetComponent implements OnInit {
  @Input() itemPreset: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  username: any = [];
  name: any = '';
  selected: any = [];
  presetId: any = [];
  loading: boolean = false;

  constructor(private auth: AuthService, private api: ApiService) {

  }

  ngOnInit(): void {
    this.refreshFavorite();
  }
  ngAfterViewInit() {
    this.messageChanged.next(this.selected);
    setTimeout(() => {
      console.log('item', this.itemPreset);
      if (this.itemPreset) {
        let tam = this.itemPreset['data']._id;
        this.username.forEach((el, idx) => {
          if (tam.includes(el.Id)) {
            this.selected.push(this.username[idx]);
          }
        })
      }
    }, 1500);


  }
  async refreshFavorite() {
    this.loading = true;
    this.username = [];
    const res = await this.api.getAllPreset(1, 50);
    console.log(res);
    if (res.status == 'OK') {
      for (let i = 0; i < res.data.length; i++) {
        let tam = new share_layoutConfigCam();
        tam.Id = res['data'][i]._id;
        tam.Name = res['data'][i].presetName;
        tam.cols = res['data'][i].mCols;
        tam.rows = res['data'][i].mRows;
        tam.dashboard = res['data'][i].dashboard;
        tam.playerConfig = res['data'][i].playerConfig;
        this.username.push(tam);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }



    this.loading = false;

  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    //console.log(data.userData);
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
  }
  selectionChanged(value: any) {
    // console.log(value.Id);
    this.presetId = [];
    value.forEach(el => {
      this.presetId.push(el.Id);
    });
    this.messageChanged.next(this.presetId);
  }
  ngOnChanges(changes: SimpleChanges) {
    for (const propName in changes) {
      if (changes.hasOwnProperty(propName)) {
        if (propName == 'itemPreset' && changes[propName].currentValue) {
        const temp =changes[propName].currentValue;
          console.log('propName', changes[propName].currentValue);
          // console.log('item', this.itemPreset);
          // if (this.itemPreset) {
            let tam = temp.data.presetList;
            this.username.forEach((el, idx) => {
              if (tam.includes(el.Id)) {
                this.selected.push(this.username[idx]);
              }
            })
          // }
          //   this.getCamToState(this.cameraGroups, this.live)
          // }, 300);
        }


        // console.log(propName);
      }
    }
  }

}
