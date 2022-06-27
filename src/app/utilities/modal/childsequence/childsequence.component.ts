import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Preset, User } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
//import { AuthService } from 'src/app/services/auth.service';
import { ListpresetComponent } from '../listpreset/listpreset.component';
//import { PresetComponent } from '../preset/preset.component';
import { XacnhanComponent } from '../xacnhan/xacnhan.component';

@Component({
  selector: 'app-childsequence',
  templateUrl: './childsequence.component.html',
  styleUrls: ['./childsequence.component.css']
})
export class ChildsequenceComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  @ViewChild(ListpresetComponent) modalPreset: ListpresetComponent;
  @ViewChild(XacnhanComponent) modalXacnhan: XacnhanComponent;
  sequencename: any = [];
  name: any = '';
  selected: any = [];
  preset: Preset;
  seqId: string;

  columns = [
    { name: 'Sửa', width: '10' },
    { name: 'Tên', width: '65' },
    { name: 'Số lượng Cam', width: '15' },
    // { name: 'Name', width: '20' },
    // { name: 'Description', width: '45' }
  ];
  constructor(private toast: ToastrService, private api: ApiService) { }

  ngOnInit(): void {
    this.refresh_userInfor();

  }
  async refresh_userInfor() {
    //this.sequencename = [];
    const res = await this.api.getAllSequences();
    // console.log(res);
    this.sequencename = res['data'];

  }
  selectionChanged(value: any) {
    console.log(value);
    this.messageChanged.next(value);
  }
  onDelete(e) {
    //console.log(e);
    let tam = 'sequence : ' + e.sequenceName;
    this.seqId = e.sequenceId;
    this.modalXacnhan.open(tam);
  };
  onMsgChange(item: any) {
    if (item) {
      this.refresh_userInfor();
    }
  }
  onEdit(e) {
    // console.log(e);
    let tam: Preset = {
      title: 'Cập nhật sequence',
      data: e,
      time: e['time'],
      btn_title: 'Đồng ý',
      shape: 'storage',
      shapeTitle: 'wrench'

    }
    this.preset = tam;
    this.modalPreset.open(this.preset);
  }
  onAdd() {
    let tam: Preset = {
      title: 'Thêm mới sequence',
      data: [],
      time: 0,
      btn_title: 'Lưu',
      shape: 'plus',
      shapeTitle: 'plus-circle'
    }
    this.preset = tam;
    this.modalPreset.open(this.preset);
  }
  onReceiceSignal(e: any) {
    if (e) {
      this.ondeleteSequence(this.seqId);
    }
  }
  async ondeleteSequence(Id) {
    try {
      const res = await this.api.deleteSequence(Id);
      if (res.code === 1) {
        this.toast.success('Xóa thành công !', 'Thông báo', {
          tapToDismiss: true
        })
        this.refresh_userInfor();
      } else
        this.toast.info('Xóa không thành công ! ' + res.message, 'Thông báo', {
          tapToDismiss: true
        })
    } catch (err) {
      this.toast.error('Lỗi : ' + err, 'Lỗi', {
        tapToDismiss: true
      })
    }

  }


}
