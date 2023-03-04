import { Component, OnInit, Inject } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-logchitiet',
  templateUrl: './logchitiet.component.html',
  styleUrls: ['./logchitiet.component.css']
})
export class LogchitietComponent implements OnInit {
  content: any;
  title: string;
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  dataDetailLog: any = [];
  selected: boolean;
  modal: boolean = true;

  constructor(@Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    // console.log(this.content);
    if (this.content.data !== null) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      // this.status = 'hoạt động';
      this.loadChiTiet(this.content.data);
    }

  }
  setData() {

  }
  async loadChiTiet(id: any) {
    // console.log(id);
    var newData: any = [];
    try {
      const res = await this.api.getLoggedBySesion(id);
      console.log(res);
      if (res.code == 1) {
        //this.ser.showSuccess('Cập nhật thành công!');
        let tam = res.data;

        //  console.log(newData);
        this.dataDetailLog = tam.map((d, i) => ({
          idx: i + 1,
          logId: d.logId,
          userId: d.userId,
          otp: this.ser.isJsonString(d.data) ? JSON.parse(d.data).otp : '',
          token: d.token,
          action: d.action,
          ip: JSON.parse(d.comment).IP,
          description: JSON.parse(d.comment).Description,
          createdOn: this.ser.formatDate(d.createdOn),
        }))
        //console.log(this.dataDetailLog);
      }
    } catch (e) {
      this.ser.showError(e);
    }
  }
  selectionChanged(e) {

  }

}
