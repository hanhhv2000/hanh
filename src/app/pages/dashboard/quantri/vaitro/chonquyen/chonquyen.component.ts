import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chonquyen',
  templateUrl: './chonquyen.component.html',
  styleUrls: ['./chonquyen.component.css']
})
export class ChonquyenComponent implements OnInit {
  perName: any = [];
  selected: any = [];
  selectedPer: any = [];
  len: any;
  content: any;
  result: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private api: ApiService) {
    this.content = data.content;
    //console.log(this.content)
  }

  ngOnInit(): void {
    this.refresh_per();

  }
  async refresh_per() {
    const res = await this.api.getAllPermissions();
    // console.log(res)
    if (res.code === 1) {
      this.perName = res.data;
      this.perName.sort((a, b) => (a.permissionId > b.permissionId) ? 1 : ((b.permissionId > a.permissionId) ? -1 : 0));
      let tam = [];
      if (this.content.length > 0) {
        this.content.forEach(d => {
          tam.push(d.permissionId);
        })
        // }, 500);
        this.perName.forEach(x => {
          if (tam.includes(x.permissionId)) {
            this.selected.push(x);
          }
        })
      }
      //  console.log(this.selected)
    }

  }
  setRight() {
    //  console.log(this.selectedPer);
    if (this.selectedPer.length > 0) {
      this.selectedPer.forEach(d => {
        this.result.push(d.permissionId);
      })
    } else
      this.result = [];

  }
  selectionChanged(e: any) {
    // console.log(e);
    this.selectedPer = [];
    e.forEach(el => {
      this.selectedPer.push({ permissionId: el.permissionId, permissionDescription: el.permissionDescription })
    });
    this.len = this.selectedPer.length;
  }
}
