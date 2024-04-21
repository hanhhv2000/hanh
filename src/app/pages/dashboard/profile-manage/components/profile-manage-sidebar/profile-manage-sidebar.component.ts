import { Component, OnInit } from '@angular/core';
import { AdminApiService } from 'app/services/admin-api.service';
import { IFilterProfile } from 'app/pages/dashboard/profile-manage/components/profile-manage-sidebar/types';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { ISelectionOptions } from 'app/interfaces/selection-options';

enum ETab {
  tabOne,
  tabTwo,
}

@Component({
  selector: 'app-profile-manage-sidebar',
  templateUrl: './profile-manage-sidebar.component.html',
  styleUrls: ['./profile-manage-sidebar.component.css'],
})
export class ProfileManageSidebarComponent implements OnInit {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  public readonly ETabValue = ETab;
  public readonly defaultImagePreviewSrc = 'assets/imgs/ic_camera-upload.png';
  public readonly multiSelectSettings: IDropdownSettings = {
    singleSelection: false,
    idField: 'value',
    textField: 'label',
    selectAllText: 'Chọn tất cả',
    unSelectAllText: 'Bỏ chọn tất cả',
    noDataAvailablePlaceholderText: 'Không có dữ liệu',
    noFilteredDataAvailablePlaceholderText: 'Không có dữ liệu',
    searchPlaceholderText: 'Tìm',
    allowSearchFilter: true,
  };
  public readonly singleSelectSettings: IDropdownSettings = {
    singleSelection: true,
    idField: 'value',
    textField: 'label',
    noDataAvailablePlaceholderText: 'Không có dữ liệu',
    noFilteredDataAvailablePlaceholderText: 'Không có dữ liệu',
    searchPlaceholderText: 'Tìm',
    allowSearchFilter: true,
  };
  activeTab: ETab;
  isSidebarExpand: boolean;
  objectTypeSelectionData: ISelectionOptions[];
  nationalitySelectionData: ISelectionOptions[];
  profileImagePreview: {
    src: string;
    isUploaded: boolean;
  };
  filterByFacePictureError: string;
  filterProfileParams: IFilterProfile | null;

  constructor(private adminApiService: AdminApiService) {
    this.activeTab = ETab.tabOne;
    this.isSidebarExpand = true;
    this.objectTypeSelectionData = [];
    this.nationalitySelectionData = [];
    this.profileImagePreview = {
      src: this.defaultImagePreviewSrc,
      isUploaded: false,
    };
    this.filterByFacePictureError = '';
    this.filterProfileParams = {
      idCard: '',
      objectTypeIds: [],
      name: '',
      address: '',
      sex: '-1',
      nationalityId: '',
      start: 0,
      length: 10000,
    };
  }

  ngOnInit() {
    (async () => {
      try {
        const getObjectTypesResponse =
          await this.adminApiService.getAllObjectType();
        if (getObjectTypesResponse.length) {
          const convertedData: ISelectionOptions[] = [];
          getObjectTypesResponse.forEach((objectItem) =>
            convertedData.push({
              label: objectItem.name,
              value: objectItem.objectId,
            }),
          );
          this.objectTypeSelectionData = [...convertedData];
        }
      } catch (error) {
        console.log(error);
      }
    })();

    (async () => {
      try {
        const getNationalityResponse =
          await this.adminApiService.getAllNationality();
        if (getNationalityResponse.length) {
          const convertedData: ISelectionOptions[] = [];
          getNationalityResponse.forEach((nationalityItem) =>
            convertedData.push({
              label: nationalityItem.name,
              value: nationalityItem.nationalityId,
            }),
          );
          this.nationalitySelectionData = [...convertedData];
        }
      } catch (error) {
        console.log(error);
      }
    })();
  }

  handleChangeTab(tab: ETab) {
    this.activeTab = tab;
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

  // ---------------------------------------- FORM HANDLER ----------------------------------------
  async handleUploadImage(event) {
    const files = event.target.files;
    if (files.length) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(files[0]);
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject('Tải lên hình ảnh lên thất bại');
      })
        .then((response: string) => {
          if (response) {
            this.profileImagePreview = {
              isUploaded: true,
              src: response,
            };
          }
        })
        .catch((error) => (this.filterByFacePictureError = error))
        .finally(() => {
          // INFO: reset value for case upload the same image twice
          event.target.value = null;
        });
    }
  }

  handleRemoveFaceImage() {
    this.profileImagePreview = {
      isUploaded: false,
      src: this.defaultImagePreviewSrc,
    };
  }

  handleFilterProfile() {
    console.log(this.filterProfileParams);
  }
}
