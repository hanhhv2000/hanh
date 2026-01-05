import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
// import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Preset, User } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
//import { AuthService } from 'src/app/services/auth.service';
import { ListpresetComponent } from '../listpreset/listpreset.component';
import { XacnhanComponent } from 'app/shared/components/xacnhan/xacnhan.component';
//import { PresetComponent } from '../preset/preset.component';
// import { XacnhanComponent } from '../xacnhan/xacnhan.component';

@Component({
  selector: 'app-childsequence',
  templateUrl: './childsequence.component.html',
  styleUrls: ['./childsequence.component.css']
})
export class ChildsequenceComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  // @ViewChild(ListpresetComponent) modalPreset: ListpresetComponent;
  @ViewChild(XacnhanComponent) modalXacnhan: XacnhanComponent;

  sequencename: any = [];
  name: any = '';
  selected: any = [];
  preset: Preset;
  seqId: string;
  dialogResult: string;
  columns = [
    { name: 'Sửa', width: '10' },
    { name: 'Tên', width: '65' },
    { name: 'Số lượng Cam', width: '15' },
  ];
  constructor(private toast: ToastrService, private api: ApiService) { }

  ngOnInit(): void {
    this.refresh_sequence();
  }

  async refresh_sequence() {
    const res = await this.api.getAllSequences();
    console.log('res.data',res);
   }
  selectionChanged(value: any) {
    // console.log(value);
    this.messageChanged.next(value);
  }
  onDelete(e) {
    //console.log(e);
    let tam = 'sequence : ' + e.sequenceName;
    this.seqId = e.sequenceId;
    // this.openDialog(XacnhanComponent, tam);
  };
  onMsgChange(item: any) {
    if (item) {
      this.refresh_sequence();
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
    // this.modalPreset.open(this.preset);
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
    // this.openDialog(ListpresetComponent, tam)
    // this.modalPreset.open(this.preset);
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
        this.refresh_sequence();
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
  // ngAfterViewInit() {
  //   this.modalPreset.msg.subscribe(us => {
  //     console.log('msg:', us);
  //   })
  // }
  // openDialog(t: any, s: any) {
  //   const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
  //   dialogRef.afterClosed().subscribe(result => {
  //     this.dialogResult = result.data;
  //     if (this.dialogResult) {
  //       switch (t) {
  //         case XacnhanComponent:
  //           this.ondeleteSequence(this.seqId);
  //           break;
  //       }

  //     }
  //   });
  // }


}
