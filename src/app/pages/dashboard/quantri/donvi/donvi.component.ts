import { Component, OnInit, ViewChild } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { Preset } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { XacnhanComponent } from 'src/app/utilities/modal/xacnhan/xacnhan.component';
import { ShareDataService } from '../../../share-data.service';
import { CapnhatDonviComponent } from './capnhat-donvi/capnhat-donvi.component';

@Component({
  selector: 'app-donvi',
  templateUrl: './donvi.component.html',
  styleUrls: ['./donvi.component.css']
})
export class DonviComponent implements OnInit {
  @ViewChild(CapnhatDonviComponent) modalCapnhatDonvi: CapnhatDonviComponent;
  @ViewChild(XacnhanComponent) modalXacnhan: XacnhanComponent;
  title = "Thông tin đơn vị";
  thisIsTheResult = true;
  orgName: any = [];
  Preset: Preset;
  selected: any = [];
  options = true;
  dialogResult: string;
  prCode: any = [];
  pCode: any = [];


  constructor(private ser: ShareDataService, private api: ApiService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.ser.transferData("Admin", true);
    this.refresh_Org();
  }
  onMessageChange(e: any) {

  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    console.log(res);
    this.orgName = res['data'];
    this.orgName.forEach(el => {
      if (el.status == 'hoạt động') {
        el.status = true;
        this.prCode.push(el.parentCode);
      }
      else {
        el.status = false;
      }
    });
    //  console.log(this.prCode);
    this.pCode = this.prCode.filter(this.onlyUnique);
    this.pCode.sort();
    this.pCode.reverse();
    //console.log(unique);
  }
  onDelete(e) {
    //console.log(e);
    let tam = 'sequence : ' + e.sequenceName;

  };
  onlyUnique(value, index, self) {
    if (value !== '')
      return self.indexOf(value) === index;
  }
  onMsgChange(item: any) {
    if (item) {
      this.refresh_Org();
    }
  }
  onEdit(e) {
    // console.log(e);
    let tam = {
      title: 'Cập nhật đơn vị',
      data: e,
      prCode: this.pCode,
      btn_title: 'Đồng ý',
      shape: 'storage',
      shapeTitle: 'wrench'
    }
    this.openDialog(tam);
    // this.preset = tam;
    // this.modalPreset.open(this.preset);
  }
  onAdd() {
    let tam = {
      title: 'Thêm mới đơn vị',
      data: [],
      prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'plus-circle'
    }
    // this.preset = tam;
    // this.modalPreset.open(this.preset);
    this.openDialog(tam);
  }
  selectionChanged(e) {

  }
  openDialog(s: any) {
    const dialogRef = this._clrDialogService.open(CapnhatDonviComponent, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log(this.dialogResult);
      // if (this.dialogResult) {
      //   this.ondeleteSequence(this.seqId);
      // }
    });
  }
}
