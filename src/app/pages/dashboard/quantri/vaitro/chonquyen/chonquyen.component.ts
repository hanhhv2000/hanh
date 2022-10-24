import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
//import { Console } from 'console';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chonquyen',
  templateUrl: './chonquyen.component.html',
  styleUrls: ['./chonquyen.component.css']
})
export class ChonquyenComponent implements OnInit {
  @Output() messageChanged = new EventEmitter<any>();
  @Input() selectedPermission: any;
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
    this.refreshPer();
    // console.log(this.content);
    setTimeout(() => {
      this.refresh_per();

    }, 500);

    //  this.selectedPer = [];
    // if (this.selectedPermission.length > 0) {
    //   let tam = [];
    //   this.selectedPermission.forEach(d => {
    //     tam.push(d.permissionId);
    //   });
    //   if (tam.length > 0) {
    //     this.selectedPermission.forEach(x => {
    //       if (tam.includes(x.permissionId)) {
    //         this.selected.push(x);
    //       }
    //     });
    //   }
    //   console.log(this.selectedPermission);
    // }
  }
  async refreshPer() {
    const res = await this.api.getAllPermissions();
    // console.log(res)
    if (res.code === 1) {
      this.perName = res.data;

    }
    //  console.log(this.allPermission)
  }
  private refresh_per() {
    // this.perName = this.content.allPermission;
    let tam = [];
    if (this.selectedPermission.length > 0) {
      this.selectedPermission.forEach(d => {
        tam.push(d.permissionId);
      });
    }
    if (tam.length > 0) {
      this.perName.forEach(x => {
        if (tam.includes(x.permissionId)) {
          this.selected.push(x);
        }
      })
      this.selected.forEach(el => {
        this.selectedPer.push({ permissionId: el.permissionId, permissionDescription: el.permissionDescription })
      });
      // this.vaitroForm
    }
    else
      this.selected = [];
    //  }
    console.log(this.selected)
  }

  selectionChanged(e: any) {
    this.selectedPer = [];
    e.forEach(el => {
      this.selectedPer.push({ permissionId: el.permissionId, permissionDescription: el.permissionDescription });
      this.messageChanged.emit(this.selectedPer);
    });
    this.len = this.selectedPer.length;
  }
}
