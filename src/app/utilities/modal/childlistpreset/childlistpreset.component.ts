import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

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

  constructor(private auth: AuthService, private api: ApiService) {}

  ngOnInit(): void {
    this.refreshFavorite();
  }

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
  }

  async refreshFavorite() {
    this.loading = true;
    this.username = [];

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