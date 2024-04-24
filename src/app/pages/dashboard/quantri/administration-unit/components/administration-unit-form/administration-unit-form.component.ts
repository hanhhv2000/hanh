import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ShareDataService } from 'app/pages/share-data.service';
import { ApiService } from 'app/services/api.service';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { IAdministrationUnitFormData } from 'app/interfaces/administrationUnit';
import { ISelectionOptions } from 'app/interfaces/selection-options';

declare let L: any;

@Component({
  selector: 'app-administration-unit-form',
  templateUrl: './administration-unit-form.component.html',
  styleUrls: ['./administration-unit-form.component.css'],
})
export class AdministrationUnitFormComponent implements OnInit {
  dialogContent: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string;
  modal = true;
  map: any;
  baseMaps: any;
  latMap: any;
  lngMap: any;
  drawlayer: any;
  osm: any = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 20,
    attribution:
      '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  });
  layerControl: any;
  blueIcon = new L.Icon({
    iconUrl:
      'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
  MyCustomMarker = L.Icon.extend({
    options: {
      shadowUrl: null,
      iconAnchor: new L.Point(12, 12),
      iconSize: new L.Point(38, 64),
      iconUrl: '../../../../../../../assets/imgs/iconDonvi.svg',
    },
  });
  public readonly parentUnitList: any = [
    {
      id: '0',
      text: 'Thành phố Hà Nội',
      children: [
        {
          text: 'Thành phố Đắk Nông234234#$%$#%$#@#$, Thành phố Hà Nội',
          id: '5e00743d1d5a47321c563d85',
        },
        {
          text: 'Quận Ba Đình, Thành phố Hà Nội',
          id: '5e1ec173cbac05512236e66c',
        },
        {
          text: 'Quận Hoàn Kiếm, Thành phố Hà Nội',
          id: '5e1ec173cbac05512236e66d',
        },
      ],
    },
  ];
  public readonly unitLevelList: ISelectionOptions[] = [
    {
      value: '5e3d290b620d0361acc88bd8',
      label: 'Tỉnh',
    },
    {
      value: '5e3d2933620d0361acc88bd9',
      label: 'Thành phố',
    },
    {
      value: '5e3d29b7620d0361acc88bde',
      label: 'Quận',
    },
    {
      value: '5e3d29b7620d0361acc88bdf',
      label: 'Huyện',
    },
    {
      value: '5e3d29b7620d0361acc88be0',
      label: 'Thị xã',
    },
    {
      value: '5e3d29b7620d0361acc88be1',
      label: 'Xã',
    },
    {
      value: '5e3d29b7620d0361acc88be2',
      label: 'Phường',
    },
    {
      value: '5e3d29b7620d0361acc88be3',
      label: 'Thị trấn',
    },
  ];
  administrationUnitFormData: IAdministrationUnitFormData = {
    orderSort: 0,
    parentUnit: '',
    unitName: '',
    unitLevel: this.unitLevelList[0].value,
    coordinates: [],
    active: true,
    showDataAtManageScreen: true,
  };
  administrationUnitForm: FormGroup;

  constructor(
    @Inject(CLR_DIALOG_DATA) public data,
    private ser: ShareDataService,
    public dialogRef: ClrDialogRef<AdministrationUnitFormComponent>,
    private api: ApiService,
  ) {
    this.dialogContent = data.content;
    this.administrationUnitForm = new FormGroup({
      orderSort: new FormControl(this.administrationUnitFormData.orderSort),
      parentUnit: new FormControl(this.administrationUnitFormData.parentUnit),
      unitName: new FormControl(this.administrationUnitFormData.unitName, [
        Validators.required,
      ]),
      unitLevel: new FormControl(this.administrationUnitFormData.unitLevel),
      coordinates: new FormControl(this.administrationUnitFormData.coordinates),
      active: new FormControl(this.administrationUnitFormData.active),
      showDataAtManageScreen: new FormControl(
        this.administrationUnitFormData.showDataAtManageScreen,
      ),
    });
  }

  ngOnInit(): void {
    this.title = this.dialogContent.title;
    this.shapeTitle = this.dialogContent.shapeTitle;
    if (this.dialogContent.data) {
      const dialogContentData = this.dialogContent.data;
      this.administrationUnitForm.patchValue({
        orderSort: dialogContentData.orderSort,
        parentUnit: dialogContentData.parentUnit,
        unitName: dialogContentData.unitName,
        unitLevel: dialogContentData.unitLevel,
        coordinates: dialogContentData.coordinates,
        active: dialogContentData.active,
        showDataAtManageScreen: dialogContentData.showDataAtManageScreen,
      });
    }
    this.loadBanDo();
    setTimeout(() => {
      this.loadToolbar(this.title);
      this.changeTooltip();
    }, 500);
    if (this.title == 'Cập nhật đơn vị') {
      setTimeout(() => {
        this.loadMarkerOrg(this.dialogContent.data);
        this.clickHandler(this.dialogContent.data);
      }, 500);
    }
  }

  // INFO: modal handler
  handleModalOpenChange(e) {
    this.modal = e;
  }

  // INFO: map handler
  loadBanDo() {
    setTimeout(() => {
      this.map = L.map('map', {
        center: [10.7852677, 106.6931637],
        zoom: 13,
        layers: [this.osm],
      });
      this.baseMaps = {
        StreetMap: this.osm,
      };
      this.layerControl = L.control.layers(this.baseMaps).addTo(this.map);
    }, 100);
  }

  loadToolbar(t: any) {
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    this.drawlayer = L.featureGroup({
      position: 'topright',
      collapsed: false,
    }).addTo(this.map);
    const drawPluginOptions = {
      position: 'topright',
      edit: {
        featureGroup: this.drawlayer,
        poly: {
          allowIntersection: false,
        },
      },
      draw: {
        polyline: false,
        polygon: false,
        circle: false,
        rectangle: false,
        circlemarker: false,
        marker: {
          icon: new this.MyCustomMarker(),
        },
      },
    };
    const drawControl = new L.Control.Draw(drawPluginOptions);
    this.map.addControl(drawControl);
    const app = this;
    this.map.on(L.Draw.Event.CREATED, function(e) {
      const type = e.layerType;
      const layer = e.layer;
      if (type === 'marker') {
        lat.value = parseFloat(layer._latlng.lat).toFixed(6);
        lng.value = parseFloat(layer._latlng.lng).toFixed(6);

        app.drawlayer.addLayer(layer);
        //  app.onClickOK(lat.value, lng.value);
        // this.onClickOK();
      }
    });
    this.map.on(L.Draw.Event.EDITED, function(e) {
      const layers = e.layers;
      if (layers) {
        layers.eachLayer(function(layer) {
          if (layer._latlng) {
            lat.value = parseFloat(layer._latlng.lat).toFixed(6);
            lng.value = parseFloat(layer._latlng.lng).toFixed(6);
            app.drawlayer.addLayer(layer);
          }
        });
      }
    });
    this.map.on(L.Draw.Event.DELETED, function(e) {
      e.layers.eachLayer((layer) => {
        app.drawlayer.removeLayer(layer);
      });
    });
  }

  loadMarkerOrg(data: IAdministrationUnitFormData) {
    const dataLat = data.coordinates?.[0]?.[1].toString() ?? '';
    const dataLong = data.coordinates?.[0]?.[0]?.toString() ?? '';
    const to = new this.MyCustomMarker();
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    lat.value = dataLat;
    lng.value = dataLong;
    const marker = new L.marker([
      dataLat == '' || dataLat == null ? '' : parseFloat(dataLat),
      dataLong == '' || dataLong == null ? '' : parseFloat(dataLong),
    ]).addTo(this.map);
    marker.setIcon(to);
    this.drawlayer.addLayer(marker);
  }

  changeTooltip() {
    L.drawLocal = {
      draw: {
        toolbar: {
          actions: {
            title: 'Huỷ',
            text: 'Bỏ qua',
          },
          finish: {
            title: 'Đã chọn',
            text: 'Chọn',
          },
          undo: {
            title: '- your text-',
            text: '- your text-',
          },
          buttons: {
            polyline: '- your text-',
            polygon: '- your text-',
            rectangle: '- your text-',
            circle: '- your text-',
            marker: 'Nhấn vào để chọn marker',
            circlemarker: '- your text-',
          },
        },
        handlers: {
          circle: {
            tooltip: {
              start: '- your text-',
            },
            radius: '- your text-',
          },
          circlemarker: {
            tooltip: {
              start: '- your text-.',
            },
          },
          marker: {
            tooltip: {
              start: 'Kéo marker và thả vào vị trí',
            },
          },
          polygon: {
            tooltip: {
              start: '- your text-.',
              cont: '- your text-.',
              end: '- your text-.',
            },
          },
          polyline: {
            error: '<strong>Error:</strong> shape edges cannot cross!',
            tooltip: {
              start: 'Click to start drawing line.',
              cont: 'Click to continue drawing line.',
              end: 'Click last point to finish line.',
            },
          },
          rectangle: {
            tooltip: {
              start: '- your text-.',
            },
          },
          simpleshape: {
            tooltip: {
              end: 'Release mouse to finish drawing.',
            },
          },
        },
      },
      edit: {
        toolbar: {
          actions: {
            save: {
              title: 'Lưu điều chỉnh',
              text: 'Lưu',
            },
            cancel: {
              title: 'Bỏ qua điều chỉnh, Bỏ qua tất cả thay đổi',
              text: 'Bỏ qua',
            },
            clearAll: {
              title: 'Xoá hết layers',
              text: 'Xoá tất cả',
            },
          },
          buttons: {
            edit: 'Điều chỉnh layers',
            editDisabled: 'Không có layers để điều chỉnh',
            remove: 'Xoá layer',
            removeDisabled: 'Không có layers to xoá',
          },
        },
        handlers: {
          edit: {
            tooltip: {
              text: 'Kéo đơn vị để điều chỉnh.',
              // subtext: 'Click bỏ qua để huỷ điều chỉnh.'
            },
          },
          remove: {
            tooltip: {
              text: 'Nhấn vào đơn vị nào muốn xoá!',
            },
          },
        },
      },
    };
  }

  clickHandler(e) {
    const dataLat = e.coordinates?.[0]?.[1].toString() ?? '';
    const dataLong = e.coordinates?.[0]?.[0]?.toString() ?? '';
    if (e.lat !== null && dataLong !== null) {
      this.map.panTo(new L.LatLng(dataLat, dataLong));
      // this.changeColorMarker(e, this.layerOrg);
    }
  }

  async onSubmitMarkedLocation() {
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    if (lat.value !== '' && lng.value !== '') {
      this.administrationUnitForm.patchValue({
        coordinates: [[lng.value, lat.value]],
      });
    } else {
      this.ser.showInfo('Chưa chọn toạ độ!');
    }
  }

  // INFO: form handler
  handleCheckboxChange(event) {
    this.administrationUnitForm.patchValue({
      [event.target.name]: event.target.checked,
    });
  }

  async handleSubmitData() {
    console.log(this.administrationUnitForm.value);
    // const parentcode = this.administrationUnitForm.controls.donviCha.value;
    // let res: any;
    // const maDonVi = this.administrationUnitForm.controls.maDonVi.value
    //   .toString()
    //   .replaceAll(' ', '');
    // const tenDonVi = this.administrationUnitForm.controls.tenDonVi.value
    //   .toString()
    //   .trimEnd()
    //   .trimStart();
    // const diachi = this.administrationUnitForm.controls.diachi.value
    //   .toString()
    //   .trimEnd()
    //   .trimStart();
    // //todo: substring (20)
    // const longitudeVal = this.administrationUnitForm.controls.kinhdo.value
    //   .toString()
    //   .replaceAll(' ', '');
    // let kinhdo = '';
    // if (longitudeVal) {
    //   const longitudeStr = longitudeVal.toString();
    //   kinhdo = longitudeStr;
    //   if (longitudeStr.length > 50) {
    //     kinhdo = longitudeStr.substring(0, 50);
    //   }
    // }
    // let vido = '';
    // const latitudeVal = this.administrationUnitForm.controls.vido.value
    //   .toString()
    //   .replaceAll(' ', '');
    // if (latitudeVal) {
    //   const latitudeStr = latitudeVal.toString();
    //   vido = latitudeStr;
    //   if (latitudeStr.length > 50) {
    //     vido = latitudeStr.substring(0, 50);
    //   }
    // }
    // console.log(longitudeVal, latitudeVal);
    // const sta =
    //   this.administrationUnitForm.controls.tinhtrang.value == true
    //     ? 'hoạt động'
    //     : 'không hoạt động';
    // if (!this.ser.checkIfAllControlsAreValid(this.administrationUnitForm)) {
    //   this.ser.showInfo('Kiểm tra dữ liệu nhập !');
    // } else {
    //   try {
    //     if (this.title == 'Thêm mới đơn vị') {
    //       debugger;
    //       res = await this.api.createOrganization(
    //         maDonVi,
    //         parentcode,
    //         tenDonVi,
    //         diachi,
    //         vido,
    //         kinhdo,
    //       );
    //       if (res.code === 1) {
    //         this.ser.showSuccess('Thêm mới thành công!');
    //         this.dialogRef.close({ data: true });
    //       } else {
    //         if (res.msg != null && res.msg != '') {
    //           this.ser.showWarn(res.msg);
    //         } else {
    //           this.ser.showWarn('Thêm mới không thành công!');
    //         }
    //         this.modal = true;
    //       }
    //     } else {
    //       res = await this.api.updateOrganization(
    //         maDonVi,
    //         parentcode,
    //         tenDonVi,
    //         diachi,
    //         vido,
    //         kinhdo,
    //         sta,
    //       );
    //       //str = 'Cập nhật thành công!';
    //       if (res.code === 1) {
    //         this.ser.showSuccess('Cập nhật thành công!');
    //         this.dialogRef.close({ data: true });
    //       } else {
    //         this.ser.showWarn('Cập nhật không thành công!');
    //         this.modal = true;
    //       }
    //     }
    //   } catch (er) {
    //     this.ser.showError('Lỗi: ' + er);
    //     this.modal = true;
    //   }
    // }
  }
}
