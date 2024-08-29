import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ApiService } from 'app/services/api.service';
import { ClrDialogRef, CLR_DIALOG_DATA, ClrDialogService } from 'clr-dialog';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ListpresetComponent } from '../listpreset/listpreset.component';
import { XacnhanComponent } from '../xacnhan/xacnhan.component';
import { Preset } from 'app/pages/share-data';

@Component({
  selector: 'app-sequence',
  templateUrl: './sequence.component.html',
  styleUrls: ['./sequence.component.css']
})
export class SequenceComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  basic = false;
  seq = null;
  title = 'Thông tin Sequence';
  username: any = [];
  item: any = [];
  name: any;
  modal: boolean = true;
  content: string;
  subscription: Subscription;
  sequencename: any = [];
  seqId: string;
  preset: Preset;
  loading: boolean = false;

  constructor(private load: ShareDataService,
    @Inject(CLR_DIALOG_DATA) public data,
    public dialogRef: ClrDialogRef<SequenceComponent>,
    private api: ApiService,
    private _clrDialogService: ClrDialogService) {
    this.content = data.content;
  }
  ngOnInit(): void {
    this.refresh_sequence();
  }
  async refresh_sequence() {
    this.loading = true
    const res = await this.api.getAllSequences();
    this.sequencename = res['data'];
    this.loading = false;

  }
  onEdit(e) {
    // console.log(e);
    let tam = {
      title: 'Cập nhật sequence',
      data: e,
      time: e['time'],
      btn_title: 'Đồng ý',
      shape: 'storage',
      shapeTitle: 'wrench'
    }
    this.preset = tam;
    // this.modalPreset.open(this.preset);
    this.openDialog(ListpresetComponent, tam)
  }
  onAdd() {
    let tam = {
      title: 'Thêm mới sequence',
      data: [],
      time: 0,
      btn_title: 'Lưu',
      shape: 'check',
      shapeTitle: 'plus-circle'
    }
    this.preset = tam;
    this.openDialog(ListpresetComponent, tam)
  }
  onDelete(e) {
    let tam = 'sequence : ' + e.sequenceName;
    this.seqId = e.sequenceId;
    this.openDialog(XacnhanComponent, tam);
  };
  async ondeleteSequence(Id: string) {
    try {
      const res = await this.api.deleteSequence(Id);
      if (res.code === 1) {
        this.load.showSuccess('Xóa thành công !')
        this.refresh_sequence();
      }
    } catch (err) {
      this.load.showError('Lỗi : ' + err);
    }
  }
  selectionChanged(value: any) {

  }

  onMessageChange(item: any) {
    this.item = [];
    this.item = item;
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      if (result.data) {
        switch (t) {
          case XacnhanComponent:
            this.ondeleteSequence(this.seqId);
            break;
          case ListpresetComponent:
            this.refresh_sequence();
            break;
        }
      }
    });
  }
}
