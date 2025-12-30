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

<<<<<<< HEAD
  constructor(private auth: AuthService, private api: ApiService) { }
=======
  constructor(private auth: AuthService, private api: ApiService) {}
>>>>>>> dev

  ngOnInit(): void {
     const cachedUserInfo = localStorage.getItem(CACHE_ITEM_NAME);
    this.userInfo = JSON.parse(cachedUserInfo);
    this.refreshFavorite();
  }
<<<<<<< HEAD
  ngAfterViewInit() {
    this.messageChanged.next(this.selected);
=======

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['itemPreset'] && changes['itemPreset'].currentValue) {
      const seqData = changes['itemPreset'].currentValue;

      // Reset selected trước khi mark lại (QUAN TRỌNG – tránh cộng dồn)
      this.selected = [];

      if (seqData.data && Array.isArray(seqData.data.presetList)) {
        const oldPresetIds = seqData.data.presetList;

        // Mark các row tương ứng với presetList cũ
        this.selected = this.username.filter(preset => 
          oldPresetIds.includes(preset.Id)
        );
      }

      // Emit ngay để parent nhận list ID ban đầu
      this.emitSelectedIds();
    }
>>>>>>> dev
  }

  async refreshFavorite() {
    this.username = [];
<<<<<<< HEAD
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
=======

    try {
      const res = await this.api.getAllPreset(1, 1000);
      if (res.status === 'OK') {
        this.username = res.data.map((item: any) => ({
          Id: item._id,
          Name: item.presetName,
          cols: item.mCols,
          rows: item.mRows,
          dashboard: item.dashboard,
          playerConfig: item.playerConfig,
        }));

        this.username.sort((a, b) => a.Name.localeCompare(b.Name));

        // Sau khi load xong → nếu đang sửa thì mark selected
        if (this.itemPreset && this.itemPreset.data && this.itemPreset.data.presetList) {
          this.selected = this.username.filter(preset => 
            this.itemPreset.data.presetList.includes(preset.Id)
          );
        }

        this.emitSelectedIds();
>>>>>>> dev
      }
    } catch (err) {
      console.error('Lỗi load Preset:', err);
    } finally {
      this.loading = false;
    }
  }

  selectionChanged(selectedRows: any[]) {
    this.selected = selectedRows;
    this.emitSelectedIds();
  }

  private emitSelectedIds() {
    const selectedIds = this.selected.map(item => item.Id);
    this.messageChanged.emit(selectedIds);
  }
}