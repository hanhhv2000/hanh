import { debugOutputAstAsTypeScript } from '@angular/compiler';
import { Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chon-vaitro',
  templateUrl: './chon-vaitro.component.html',
  styleUrls: ['./chon-vaitro.component.css']
})
export class ChonVaitroComponent implements OnInit {
  @Input() seletedVaitro: any;
  @Output() changeChon = new EventEmitter<any>();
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
    this.refresh_roles();
    // console.log(this.content);
    this.refresh_per();
    //  this.selectedPer = [];
  }
  async refresh_roles() {
    const res = await this.api.getAllRoles(false);
    // console.log(res)
    if (res.code === 1) {
      this.roleName = res.data;

    }
    //  console.log(this.allRoles)
  }
  private refresh_per() {


    let tam = [];
    this.refresh_roles().then(ax => {
      if (this.seletedVaitro.length > 0) {
        this.seletedVaitro.forEach(d => {
          tam.push(d.roleId);
        });
        // }
        if (tam.length > 0) {
          this.roleName.forEach(x => {
            if (tam.includes(x.roleId)) {
              this.selected.push(x);
            }
          })
          this.selected.forEach(el => {
            this.selectedRole.push({ roleId: el.roleId, roleDescription: el.roleDescription })
          });
        }
      }
      else
        this.selected = [];
    });
    //  }
    // console.log(this.roleName, tam)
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
      this.selectedRole.push({ roleId: el.roleId, roleDescription: el.roleDescription });
      this.changeChon.emit(this.selectedRole);
    });
    this.len = this.selectedRole.length;
  }

}
