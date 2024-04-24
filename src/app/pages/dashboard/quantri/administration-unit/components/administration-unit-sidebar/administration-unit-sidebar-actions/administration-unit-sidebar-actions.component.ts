import { Component, Input, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AdministrationUnitFormComponent } from 'app/pages/dashboard/quantri/administration-unit/components/administration-unit-form/administration-unit-form.component';
import { ShareDataService } from 'app/pages/share-data.service';
import { AdminApiService } from 'app/services/admin-api.service';
import { ClrDialogService } from 'clr-dialog';
import { AuthService } from 'app/services/auth.service';
import { IAdministrationUnitFormData } from 'app/interfaces/administrationUnit';

@Component({
  selector: 'app-administration-unit-sidebar-actions',
  templateUrl: './administration-unit-sidebar-actions.component.html',
  styleUrls: ['./administration-unit-sidebar-actions.component.css'],
})
export class AdministrationUnitSidebarActionsComponent implements OnInit {
  @Input() administrationUnitData: IAdministrationUnitFormData & {
    id: string;
  };
  isOpenRemoveModal: boolean;
  userRole: any = [];
  pCode: any = [];
  dialogResult: string;

  constructor(
    private toastr: ToastrService,
    private ser: ShareDataService,
    private adminApiService: AdminApiService,
    private _clrDialogService: ClrDialogService,
    private auth: AuthService,
  ) {
    this.isOpenRemoveModal = false;
  }

  ngOnInit(): void {
    this.ser.transferData('Admin', true);
    this.userRole = this.auth.userRoles;
  }

  handleUpdateStatus(event) {
    const statusUpdate = event.target.checked ? 1 : 0;
    this.toastr.success(
      `Sửa thành công ! ${statusUpdate} | ${this.administrationUnitData.id}`,
    );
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
    // eslint-disable-next-line no-underscore-dangle
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe((result) => {
      this.dialogResult = result.data;
    });
  }

  onAdd() {
    if (this.checkRole('org_create')) {
      const dialogParams = {
        title: 'Thêm Đơn vị hành chính',
        shapeTitle: 'plus-circle',
      };
      this.openDialog(AdministrationUnitFormComponent, dialogParams);
    } else {
      this.ser.showWarn('Chưa có quyền tạo mới!');
    }
  }

  onEdit() {
    if (this.checkRole('org_create')) {
      const dialogParams = {
        title: 'Cập nhật đơn vị',
        data: this.administrationUnitData,
        shapeTitle: 'wrench',
      };
      this.openDialog(AdministrationUnitFormComponent, dialogParams);
    } else {
      this.ser.showWarn('Chưa có quyền cập nhật!');
    }
  }
}
