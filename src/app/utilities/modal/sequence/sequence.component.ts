import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ApiService } from 'app/services/api.service';
// import { ClrDialogRef, CLR_DIALOG_DATA, ClrDialogService } from 'clr-dialog';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ListpresetComponent } from '../listpreset/listpreset.component';
// import { XacnhanComponent } from '../xacnhan/xacnhan.component';
import { Preset } from 'app/pages/share-data';

@Component({
  selector: 'app-sequence',
  templateUrl: './sequence.component.html',
  styleUrls: ['./sequence.component.css']
})
export class SequenceComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  @ViewChild('appListPreset') appListPreset!: ListpresetComponent;
  @ViewChild('appXacnhan') appXacnhan!: ListpresetComponent;
  basic = false;
  seq = null;
  title = 'Thông tin Sequence';
  username: any = [];
  item: any = [];
  name: any;
  modal: boolean = false;
  content: string;
  subscription: Subscription;
  sequencename: any = [];
  seqId: string;
  preset: Preset;
  loading: boolean = false;

  constructor(private load: ShareDataService,
    private api: ApiService,
  ) {
    // this.content = data.content;
  }
  ngOnInit(): void {
    this.refresh_sequence();
  }
  showModalSequence() {
    this.modal = true;
  }
  closeModalSequence() {
    this.modal = false;
  }
  onCloseX() {
    this.modal = false;
  }

  async refresh_sequence() {
    this.loading = true
    try {
      const res = await this.api.getAllSequence(1, 50);
      if (res.status == 'OK') {
        this.sequencename = res.data;
        this.loading = false;
      }

      console.log('seq', res)
    } catch (er) {
      console.log('Lỗi :', er);
      this.loading = false;
    }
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
    this.appListPreset.open(tam);
    // this.openDialog(ListpresetComponent, tam)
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
    this.appListPreset.open(tam);
  }
  onDelete(e) {
    let tam = { Name: e.sequenceName, Id: e._id };
    this.appXacnhan.open(tam);
   };
  async ondeleteSequence(Id: string, Name: string) {
    try {
      const res = await this.api.deleteSequence(Id);
      console.log('sequence',res)
      if (res?.status === 'OK') {
        this.load.showSuccess('Xóa thành công sequence :' + Name + ' !')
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
  handleData(data) {
    console.log('data', data)
    if (data)
      this.refresh_sequence();
  }
  conFirmDelete(data) {
    console.log('xác nhận', data);
    if (data) {
      this.ondeleteSequence(data.Id, data.Name);
    }
  }

}
