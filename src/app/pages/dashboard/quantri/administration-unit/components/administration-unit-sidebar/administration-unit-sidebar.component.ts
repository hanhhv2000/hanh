import { Component, OnInit, ViewChild } from '@angular/core';
import { AdminApiService } from 'app/services/admin-api.service';
import {
  IAdministrationUnit,
  IAdministrationUnitChild,
  IAdministrationUnitFormData,
} from 'app/interfaces/administrationUnit';
import { CapnhatDonviComponent } from 'app/pages/dashboard/quantri/donvi/capnhat-donvi/capnhat-donvi.component';
import { XacnhanComponent } from 'app/utilities/modal/xacnhan/xacnhan.component';
import { ClrDialogService } from 'clr-dialog';
import { ShareDataService } from 'app/pages/share-data.service';
import { ApiService } from 'app/services/api.service';
import { AuthService } from 'app/services/auth.service';
import { AdministrationUnitFormComponent } from 'app/pages/dashboard/quantri/administration-unit/components/administration-unit-form/administration-unit-form.component';
import { get } from 'lodash';

@Component({
  selector: 'app-administration-unit-sidebar',
  templateUrl: './administration-unit-sidebar.component.html',
  styleUrls: ['./administration-unit-sidebar.component.css'],
})
export class AdministrationUnitSidebarComponent implements OnInit {
  @ViewChild(AdministrationUnitFormComponent)
  administrationUnitForm: AdministrationUnitFormComponent;
  isSidebarExpand: boolean;
  loading = true;
  administrationUnitRoot: IAdministrationUnit[];
  administrationUnitRootTree: IAdministrationUnitChild[];
  dialogResult: string;
  orgName: any = [];
  pCode: any = [];
  orgTam: any = [];
  prCode: any = [];
  userRole: any = [];

  constructor(
    private ser: ShareDataService,
    private adminApiService: AdminApiService,
    private _clrDialogService: ClrDialogService,
    private api: ApiService,
    private auth: AuthService,
  ) {
    this.isSidebarExpand = true;
    this.administrationUnitRoot = [];
    this.administrationUnitRootTree = [];
  }

  ngOnInit() {
    this.ser.transferData('Admin', true);
    this.userRole = this.auth.userRoles;
    this.refresh_Org();
    (async () => {
      try {
        const administrationUnitResponse =
          await this.adminApiService.getAdministrationUnitData();
        if (administrationUnitResponse.length) {
          this.administrationUnitRoot = [...administrationUnitResponse];
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }

  handleCollapseSidebar() {
    this.isSidebarExpand = !this.isSidebarExpand;
    const gutterEl = document.getElementsByClassName('gutter');

    if (this.isSidebarExpand) {
      gutterEl[0].classList.remove('hide-gutter');
    } else {
      gutterEl[0].classList.add('hide-gutter');
    }

    setTimeout(() => {
      const wleft = document.getElementById('left').offsetWidth;
      const wlc = 'calc(100% - ' + wleft + 'px)';
      document.getElementById('right').style.width = wlc;
    }, 300);
  }

  async handleExpandAdministrationUnitTree(rootPathWithType: string) {
    // this.loading = rootPathWithType;
    try {
      const getAdministrationUnitTreeResponse =
        await this.adminApiService.getAdministrationUnitTree(rootPathWithType);
      if (
        getAdministrationUnitTreeResponse &&
        getAdministrationUnitTreeResponse.children.length
      ) {
        this.administrationUnitRootTree = [
          ...getAdministrationUnitTreeResponse.children,
        ];
      }
    } catch (error) {
      console.log(error);
    } finally {
      // this.loading = '';
    }
  }

  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    this.orgName = res.data; // res['data'];
    this.orgTam = res.data;
    this.orgName.forEach((el) => {
      if (el.status == 'hoạt động') {
        el.status = true;
      } else {
        el.status = false;
      }
      this.prCode.push(el.parentCode);
    });

    this.pCode = this.prCode.filter(this.onlyUnique);
    this.pCode.sort();
    this.pCode.reverse();
    this.loading = false;
  }

  async deleteOrg(orgId: any) {
    try {
      const res = await this.api.deleteOrganization(orgId);
      if (res.code === 1) {
        this.ser.showSuccess('Xóa thành công đơn vị: ' + orgId);
        this.refresh_Org();
      } else {
        this.ser.showWarn('Lỗi: ' + res.msg);
      }
    } catch (e) {
      this.ser.showError('Lỗi: ' + e);
    }
  }

  // onDelete(e) {
  //   if (this.checkRole("org_delete")) {
  //     this.openDialog(XacnhanComponent, e.orgId);
  //   } else this.ser.showWarn("Chưa có quyền xóa!");
  // }

  onlyUnique(value, index, self) {
    if (value !== '') {
      return self.indexOf(value) === index;
    }
  }

  // onMsgChange(item: any) {
  //   if (item) {
  //     this.refresh_Org();
  //   }
  // }

  // onEdit(e) {
  //   if (this.checkRole("org_create")) {
  //     let tam = {
  //       title: "Cập nhật đơn vị",
  //       data: e,
  //       prCode: this.pCode,
  //       btnTitle: "Đồng ý",
  //       shape: "storage",
  //       shapeTitle: "wrench",
  //     };
  //     this.openDialog(CapnhatDonviComponent, tam);
  //   } else this.ser.showWarn("Chưa có quyền cập nhật!");
  // }

  onAdd() {
    if (this.checkRole('org_create')) {
      const tam = {
        title: 'Thêm Đơn vị hành chính',
        shapeTitle: 'plus-circle',
      };
      this.openDialog(AdministrationUnitFormComponent, tam);
    } else {
      this.ser.showWarn('Chưa có quyền tạo mới!');
    }
  }

  checkRole(q: string) {
    const str = this.userRole.find((x) => x.permissionId === q);
    if (str) {
      return true;
    } else {
      return false;
    }
  }

  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe((result) => {
      this.dialogResult = result.data;
      if (t == XacnhanComponent) {
        if (this.dialogResult) {
          this.deleteOrg(s);
        }
      }
      if (t == CapnhatDonviComponent) {
        if (this.dialogResult) {
          this.refresh_Org();
        }
      }
    });
  }

  handleGenerateAdministrationUnit(
    data: IAdministrationUnit | IAdministrationUnitChild,
  ): IAdministrationUnitFormData & { id: string } {
    return {
      id: get(data, 'id', ''),
      orderSort: get(data, 'order', 0),
      parentUnit: get(data, 'parentId', ''),
      unitName: get(data, 'pathWithType', ''),
      unitLevel: get(data, 'type', ''),
      coordinates: get(data, 'coordinates', []),
      active: !!get(data, 'status', true),
      showDataAtManageScreen: !!get(data, 'isView', true)
    };
  }
}
