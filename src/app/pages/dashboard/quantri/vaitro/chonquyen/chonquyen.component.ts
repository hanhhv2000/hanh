import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chonquyen',
  templateUrl: './chonquyen.component.html',
  styleUrls: ['./chonquyen.component.css']
})
export class ChonquyenComponent implements OnInit {
  perName: any = [];
  selected: any = [];
  constructor(private api: ApiService) { }
  selectedPer: any = [];
  len: any;

  ngOnInit(): void {
    this.refresh_per();
  }
  async refresh_per() {
    const res = await this.api.getAllPermissions();
    // console.log(res)
    if (res.code === 1) {
      this.perName = res.data;
      this.perName.sort((a, b) => (a.permissionId > b.permissionId) ? 1 : ((b.permissionId > a.permissionId) ? -1 : 0));
    }

  }
  setRight() {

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
