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
    //this.refresh_per();
    // console.log(this.content);
    this.refresh_per();
    //  this.selectedPer = [];
  }
  private refresh_per() {

    this.perName = this.content.allPermission;
    let tam = [];
    if (this.content.current.length > 0) {
      this.content.current.forEach(d => {
        tam.push(d.permissionId);
      });
    }
    if (tam.length > 0) {
      this.perName.forEach(x => {
        if (tam.includes(x.permissionId)) {
          this.selected.push(x);
        }
      })
      // this.selected.forEach(el => {
      //   this.selectedPer.push({ permissionId: el.permissionId, permissionDescription: el.permissionDescription })
      // });
    }
    else
      this.selected = [];

    //  }
    // console.log(this.selected, this.perName, tam)
  }
  setRight() {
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
