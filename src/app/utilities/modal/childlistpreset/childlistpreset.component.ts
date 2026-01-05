import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
const CACHE_ITEM_NAME = 'userInfo';
@Component({
  selector: 'app-childlistpreset',
  templateUrl: './childlistpreset.component.html',
  styleUrls: ['./childlistpreset.component.css']
})
export class ChildlistpresetComponent implements OnInit, OnChanges {
  @Input() itemPreset: any;  // { data: { presetList: [...] }, ... } khi sửa
  @Output() messageChanged = new EventEmitter<string[]>();

  username: any[] = [];      // Danh sách tất cả Preset
  selected: any[] = [];      // Clarity datagrid selected rows (object đầy đủ)
  loading: boolean = false;
  userInfo:any=[];
   presetId: any = [];

  constructor(private auth: AuthService, private api: ApiService) { }

  ngOnInit(): void {
     const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = JSON.parse(cachedUserInfo);
    this.refreshFavorite();
  }
  ngAfterViewInit() {
    this.messageChanged.next(this.selected);
  }

  async refreshFavorite() {
    this.username = [];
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
        this.username.push(tam);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
     return this.username;
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
  }
  selectionChanged(value: any) {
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
          const temp = changes[propName].currentValue;
          if (temp.length == 0) {
            this.selected = [];
            return;
          };
          let tam = temp.data.presetList;
          this.refreshFavorite().then(d => {
            d.forEach((el, idx) => {
              if (tam.includes(el.Id)) {
                this.selected.push(this.username[idx]);
              }
            })
          })
        }
      }
    // } catch (err) {
    //   console.error('Lỗi load Preset:', err);
    // } finally {
    //   this.loading = false;
    }
  }

  // selectionChanged(selectedRows: any[]) {
  //   this.selected = selectedRows;
  //   this.emitSelectedIds();
  // }

  // private emitSelectedIds() {
  //   const selectedIds = this.selected.map(item => item.Id);
  //   this.messageChanged.emit(selectedIds);
  // }
}