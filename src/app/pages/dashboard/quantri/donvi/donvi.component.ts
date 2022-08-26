import { Component, OnInit } from '@angular/core';
import { Preset } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { ShareDataService } from '../../../share-data.service';

@Component({
  selector: 'app-donvi',
  templateUrl: './donvi.component.html',
  styleUrls: ['./donvi.component.css']
})
export class DonviComponent implements OnInit {
  title = "Thông tin đơn vị";
  thisIsTheResult = true;
  sequencename: any = [];
  Preset: Preset;

  constructor(private ser: ShareDataService, private api: ApiService) { }

  ngOnInit(): void {
    this.ser.transferData("Admin", true);
    this.refresh_Donvi();
  }
  onMessageChange(e: any) {

  }
  async refresh_Donvi() {
    //this.sequencename = [];
    const res = await this.api.getAllSequences();
    console.log(res);
    this.sequencename = res['data'];

  }
  onDelete(e) {
    //console.log(e);
    let tam = 'sequence : ' + e.sequenceName;
    // this.seqId = e.sequenceId;
    // this.openDialog(tam);
  };
  onMsgChange(item: any) {
    if (item) {
      this.refresh_Donvi();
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
    // this.preset = tam;
    // this.modalPreset.open(this.preset);
  }
  onAdd() {
    let tam: Preset = {
      title: 'Thêm mới sequence',
      data: [],
      time: 0,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'plus-circle'
    }
    // this.preset = tam;
    // this.modalPreset.open(this.preset);
  }
  selectionChanged(e) {

  }
}
