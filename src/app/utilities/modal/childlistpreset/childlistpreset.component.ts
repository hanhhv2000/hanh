//import { assertNotNull } from '@angular/compiler/src/output/output_ast';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { share_layoutConfigCam } from '../../../services/share-data';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';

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
    this.messageChanged.emit(this.selected);
    console.log('item', this.itemPreset,this.selected);
    setTimeout(() => {
      if (this.itemPreset) {
        let tam = this.itemPreset['data']._id;
        this.username.forEach((el: any, idx: any) => {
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
    // console.log(res);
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
      this.username.sort((a: any, b: any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
    this.loading = false;
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo?.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
      this.username.sort((a: any, b: any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
  }
  selectionChanged(value: any) {
    this.presetId = [];
    value.forEach((el: any) => {
      this.presetId.push(el.Id);
    });
    this.messageChanged.emit(this.presetId);
  }
  ngOnChanges(changes: SimpleChanges) {
    for (const propName in changes) {
      if (changes.hasOwnProperty(propName)) {
        if (propName == 'itemPreset' && changes[propName].currentValue) {
          const temp = changes[propName].currentValue;
          console.log('propName', changes[propName].currentValue);
          let tam = temp.data.presetList;
          this.username.forEach((el: any, idx: any) => {
            if (tam.includes(el.Id)) {
              this.selected.push(this.username[idx]);
            }
          })
        } else
          this.selected = [];
      }
    }
  }

}
