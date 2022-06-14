import { Component, OnInit, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { AutofocusDirective } from 'src/app/pages/autofocus.directive';
import { User } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { PresetComponent } from '../preset/preset.component';

@Component({
  selector: 'app-sequence',
  templateUrl: './sequence.component.html',
  styleUrls: ['./../preset/preset.component.css']
})
export class SequenceComponent implements OnInit {
  @ViewChild(AutofocusDirective) autofocus: AutofocusDirective;

  seq = null;
  username: any = [];
  item: any = [];
  name: any;
  subscription: Subscription;
  constructor(private loaddata: ShareDataService,
    private toast: ToastrService,) { }

  ngOnInit(): void {
    //this.open();
  }
  title = 'Sequence';
  chuoi = 'Preset sẽ được cấu hình'
  show = false;
  selected = [];
  user: User;
  message = '';
  open() {
    // this.show = true;
    this.seq = 'tttttttttttttttttttt';
    // this.user = Object.create(user); // clone the user (we don't want to modify the original in the dialog)
    // setTimeout(() => {
    //   if (this.autofocus) {
    //     this.autofocus.setFocus();
    //   }
    // }, 0.1);
  }
  getdata() {
    // console.log(this.name);
    // console.log(this.item);
    if (this.name !== undefined || this.item.length > 0) {
      let tam = this.dataPreset(this.name, this.item);
      this.loaddata.transferData('transferDataPreset', tam);
      this.seq = null;
      //this.loaddata.changePresets(this.item);//
    }
    else {
      this.toast.info('Chưa nhập thời gian hoặc chưa chọn Layout!');
      this.seq = 'a';
    }
  }
  dataPreset(tg, data): object {
    let item: object = {
      time: tg,
      preset: data
    }
    // item.time = tg;
    //   console.log(item);
    // item.preset = data;
    return item
  }
  onMessageChange(item: any) {
    this.item = [];

    this.item = item;
    // console.log(this.item);
  }
}
