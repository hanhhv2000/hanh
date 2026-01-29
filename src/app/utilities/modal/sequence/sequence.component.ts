import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ApiService } from '../../../services/api.service';

import { Subscription } from 'rxjs';
import { Preset } from '../../../services/share-data';
import { ListpresetComponent } from '../listpreset/listpreset.component';
import { ShareDataService } from '../../../services/share-data.service';
import { XacnhanComponent } from '../../../shared/components/xacnhan/xacnhan.component';
// import { XacnhanComponent } from '../xacnhan/xacnhan.component';


@Component({
  selector: 'app-sequence',
  templateUrl: './sequence.component.html',
  styleUrls: ['./sequence.component.css']
})
export class SequenceComponent implements OnInit {
  // @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  @ViewChild('appListPreset') appListPreset!: ListpresetComponent;
  @ViewChild('appXacnhan') appXacnhan!: XacnhanComponent;
  basic = false;
  seq = null;
  title = 'Thông tin Sequence';
  username: any = [];
  item: any = [];
  name: any;
  modal: boolean = false;
  content!: string;
  subscription: Subscription[] =[];
  sequencename: any = [];
  seqId!: string;
  preset!: Preset;
  loading: boolean = false;
  // highlight!:string;

  constructor(private load: ShareDataService,
    private api: ApiService,
  ) {
 
  }
  ngOnInit(): void {
    this.refresh_sequence();
    // this.highlight= "border: 1px solid var(--cds-alias-status-danger) !important";
  // }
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
    } catch (er) {
      console.log('Lỗi :', er);
      this.loading = false;
    }
  }
  onEdit(e:any) {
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
  onDelete(e:any) {
    let tam = { Name: e.sequenceName, Id: e._id };
    this.appXacnhan.open(tam);
   };
  async ondeleteSequence(Id: string, Name: string) {
    try {
      const res = await this.api.deleteSequence(Id);
      // console.log('sequence',res)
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
  handleData(data:any) {
    console.log('data', data)
    if (data)
      this.refresh_sequence();
  }
  conFirmDelete(data:any) {
    console.log('xác nhận', data);
    if (data) {
      this.ondeleteSequence(data.Id, data.Name);
    }
  }

}
