import { Component, Inject, OnInit } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chon-vaitro',
  templateUrl: './chon-vaitro.component.html',
  styleUrls: ['./chon-vaitro.component.css']
})
export class ChonVaitroComponent implements OnInit {
  roleName: any = [];
  selected: any = [];
  selectedRole: any = [];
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

    this.roleName = this.content.allRoles;
    let tam = [];
    if (this.content.current.length > 0) {
      this.content.current.forEach(d => {
        tam.push(d.roleId);
      });
    }
    if (tam.length > 0) {
      this.roleName.forEach(x => {
        if (tam.includes(x.roleId)) {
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
    if (this.selectedRole.length > 0) {
      this.selectedRole.forEach(d => {
        this.result.push(d.roleId);
      })
    } else
      this.result = [];

  }
  selectionChanged(e: any) {
    // console.log(e);
    this.selectedRole = [];
    e.forEach(el => {
      this.selectedRole.push({ roleId: el.roleId, roleDescription: el.roleDescription })
    });
    this.len = this.selectedRole.length;
  }

}
