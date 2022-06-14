import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Preset, User } from 'src/app/pages/share-data';
import { AuthService } from 'src/app/services/auth.service';
import { ListpresetComponent } from '../listpreset/listpreset.component';
import { PresetComponent } from '../preset/preset.component';

@Component({
  selector: 'app-childsequence',
  templateUrl: './childsequence.component.html',
  styleUrls: ['./childsequence.component.css']
})
export class ChildsequenceComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  @ViewChild(ListpresetComponent) modalPreset: ListpresetComponent;
  username: any = [];
  name: any = '';
  selected: any = [];
  preset: Preset;

  columns = [
    { name: 'Sửa', width: '10' },
    { name: 'Tên', width: '65' },
    { name: 'Số lượng Cam', width: '15' },
    // { name: 'Name', width: '20' },
    // { name: 'Description', width: '45' }
  ];
  constructor(private auth: AuthService) { }

  ngOnInit(): void {
    this.refresh_userInfor();
  }
  refresh_userInfor() {
    this.username = [];
    // let data: any = this.auth.userInfo.userData;
    // //console.log(data.userData);
    // if (data['data'] !== undefined) {
    //   for (let i = 0; i < data['data'].length; i++) {
    //     this.username.push(data['data'][i]);
    //   }
    // }
    // this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    // console.log(this.username);
  }
  selectionChanged(value: any) {
    console.log(value);
    this.messageChanged.next(value);
  }
  onDelete(e) {

  };

  onMsgChange(item: any) {
    console.log(item);
  }

  onEdit(e) { }
  onAdd() {
    let tam: Preset = {
      title: 'Thêm mới sequence',
      data: [],
      time: 0
    }
    this.preset = tam;
    this.modalPreset.open(this.preset);
  }

}
