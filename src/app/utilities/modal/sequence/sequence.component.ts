import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
//import { User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
//import { PresetComponent } from '../preset/preset.component';

@Component({
  selector: 'app-sequence',
  templateUrl: './sequence.component.html',
  styleUrls: ['./sequence.component.css']
})
export class SequenceComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;
  basic = false;
  seq = null;
  title = 'Thông tin quản lý Sequence';
  username: any = [];
  item: any = [];
  name: any;
  modal: boolean = true;
  content: string;
  subscription: Subscription;
  constructor(private loaddata: ShareDataService,
    private toast: ToastrService, @Inject(CLR_DIALOG_DATA) public data, public dialogRef: ClrDialogRef<SequenceComponent>) {
    this.content = data.content;
  }

  ngOnInit(): void {
    // console.log('ddddddddddddddd', this.content);

  }

  message = '';
  open() {
    this.basic = true;
  }
  setData() {
    if (this.name !== undefined) {
      let tam = this.dataPreset(this.name, this.item);
      // console.log('t', tam);
      this.dialogRef.close({ data: tam });
      // this.loaddata.transferData('transferDataPreset', tam);
      this.seq = null;
      this.modal = false;
      //this.loaddata.changePresets(this.item);//
    }
    else {
      this.toast.info('Chưa nhập thời gian hoặc chưa chọn Layout!');
      this.modal = true;
      this.seq = 'a';
    }
  }
  dataPreset(tg, data): object {
    let item: object = {
      time: tg,
      preset: data
    }
    return item
  }
  onMessageChange(item: any) {
    this.item = [];
    this.item = item;
    // console.log('item', item);
  }
}
