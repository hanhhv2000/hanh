import { Component, OnInit, ViewChild } from '@angular/core';
import { ClrDialogService } from 'clr-dialog';
import { ToastrService } from 'ngx-toastr';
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
  search: string = '';


  constructor(private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private _clrDialogService: ClrDialogService) { }

  ngOnInit(): void {
    this.ser.transferData("Admin", true);
    this.refresh_Org();
  }
  onMessageChange(e: any) {

  }
  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    // console.log(res);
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
    // console.log(this.orgName);
  }
  async deleteOrg(orgId: any) {
    try {
      const res = await this.api.deleteOrganization(orgId);
      if (res.code === 1) {
        this.toast.success('Xóa thành công đơn vị: ' + orgId, 'Thông báo', {
          tapToDismiss: true
        });
      }
    }
    catch (e) {
      this.toast.error('Lỗi: ' + e, 'Lỗi', {
        tapToDismiss: true
      });
    }


  }
  onDelete(e) {
    //console.log(e);
    this.openDialog(XacnhanComponent, e.orgId);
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
    console.log(e);
    let tam = {
      title: 'Cập nhật đơn vị',
      data: e,
      prCode: this.pCode,
      btn_title: 'Đồng ý',
      shape: 'storage',
      shapeTitle: 'wrench'
    }
    this.openDialog(CapnhatDonviComponent, tam);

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

    this.openDialog(CapnhatDonviComponent, tam);
  }
  selectionChanged(e) {

  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      this.dialogResult = result;
      console.log(result);
      if (t == XacnhanComponent) {
        this.deleteOrg(s);
      }
      if (this.dialogResult) {
        this.refresh_Org();
      }
    });
  }
}
