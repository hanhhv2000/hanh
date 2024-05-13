import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';
declare var L: any;
@Component({
  selector: 'app-capnhat-donvi',
  templateUrl: './capnhat-donvi.component.html',
  styleUrls: ['./capnhat-donvi.component.css']
})
export class CapnhatDonviComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string;
  btn_title: string;
  shape: string;
  status: string;
  toggleTwo = true;
  err = '';
  errVido = '';
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  donvi: string;
  TheResult = 'true';
  selectedOption: string;
  donviForm: FormGroup;
  modal = true;
  map: any;
  baseMaps: any;
  lat_Map: any;
  lng_Map: any;
  drawlayer: any;
  statusOrg: boolean = true;
  orgName: any = [];
  osm: any = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 20,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  });
  layerControl: any;
  blueIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
  MyCustomMarker = L.Icon.extend({
    options: {
      shadowUrl: null,
      iconAnchor: new L.Point(12, 12),
      iconSize: new L.Point(38, 64),
      iconUrl: '../../../../../../assets/imgs/iconDonvi.svg'
      // iconUrl: this.icontam // '../../../../assets/images/marker_camera.png'
    }
  });
  My_CustomMarker = L.Icon.extend({
    options: {
      shadowUrl: null,
      iconAnchor: new L.Point(12, 12),
      iconSize: new L.Point(38, 64),
      // iconUrl: '../../../../assets/images/iconDonvi.svg'
      iconUrl: '../../../../../../assets/imgs/marker_camera.png'
    }
  });
  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, private Auth: AuthService,
    public dialogRef: ClrDialogRef<CapnhatDonviComponent>, private api: ApiService) {
    this.content = data.content;
    this.donviForm = this.fb.group({
      donviCha: ['', [
        Validators.required,
      ]],
      maDonVi: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20),
      ]],
      tenDonVi: ['', [
        Validators.required,
        Validators.maxLength(45),
      ]],
      diachi: ['', [
        Validators.maxLength(200),
      ]],
      kinhdo: ['', [
        Validators.min(-180),
        Validators.max(180),
      ]],
      vido: ['', [
        Validators.min(-90),
        Validators.max(90),
      ]],
      tinhtrang: ['', []],
    })
  }

  ngOnInit(): void {
    // setTimeout(() => {
    //   this.GetOrg();
    // }, 500);
    // console.log(this.content)
    setTimeout(() => {
      this.loadData();
    }, 100);

    this.loadBanDo();
    setTimeout(() => {
      this.loadToolbar(this.title);
      this.changeTooltip();
    }, 500);
    if (this.title == 'Cập nhật đơn vị') {
      setTimeout(() => {
        this.loadMarkerOrg(this.content.data);
        this.clickHandler(this.content.data);
      }, 500);
    }
  }
  loadData() {
    //   console.log(this.orgName)
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.status = 'Không hoạt động';
      this.toggleTwo = false;
      this.content.prCode.forEach((d, idx) => {
        this.parentCode.push({ Value: idx, Text: d });
        this.statusOrg = false;
      })

      this.donviForm.controls.donviCha.setValue(this.Auth.userInfo.orgId);
      this.donviForm.controls.maDonVi.setValue('');
      this.donviForm.controls.tenDonVi.setValue('');
      this.donviForm.controls.diachi.setValue('');
      this.donviForm.controls.kinhdo.setValue('');
      this.donviForm.controls.vido.setValue('');
      this.donviForm.controls.tinhtrang.setValue(this.toggleTwo);

    } else {

      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.donviForm.get('maDonVi').disable();
      this.toggleTwo = this.content.data.status;
      this.status = this.toggleTwo == true ? 'Hoạt động' : 'Không hoạt động';
      this.content.prCode.forEach((d, idx) => {
        this.parentCode.push({ Value: idx, Text: d });
      });
      let temp = [];
      temp = this.content.org.filter(el => el.orgId == this.Auth.userInfo.orgId);
      // console.log('temp', temp, this.orgName);
      if (this.content.data.parentCode == temp[0].parentCode)
        this.donviForm.get('donviCha').disable();
      else
        this.parentCode = this.parentCode.filter(e => e.Text !== temp[0].parentCode);

      this.donviForm.controls.donviCha.setValue(this.content.data.parentCode);
      this.donviForm.controls.maDonVi.setValue(this.content.data.orgId);
      this.donviForm.controls.tenDonVi.setValue(this.content.data.orgDescription);
      this.donviForm.controls.diachi.setValue(this.content.data.address == null ? null : this.content.data.address);
      this.donviForm.controls.kinhdo.setValue(this.content.data.lng == null ? null : this.content.data.lng);
      this.donviForm.controls.vido.setValue(this.content.data.lat == null ? null : this.content.data.lat);
      this.donviForm.controls.tinhtrang.setValue(this.content.data.status);
    }
  }
  async GetOrg() {
    this.orgName = [];
    const res = await this.api.getAllOrganizations();
    if (res.data.length > 0) {
      for (let i = 0; i < res.data.length; i++) {
        this.orgName.push({
          orgId: res.data[i].orgId,
          // orgDescription: res.data[i].orgDescription,
          parentCode: res.data[i].parentCode,
        })
      }
    }
    console.log(this.orgName)
  }
  loadBanDo() {
    setTimeout(() => {
      this.map = L.map('map', {
        center: [10.7852677, 106.6931637],
        zoom: 13,
        layers: [this.osm]
      });
      this.baseMaps = {
        StreetMap: this.osm,
      };
      this.layerControl = L.control.layers(this.baseMaps).addTo(this.map);
    }, 100);
  }
  loadToolbar(t: any) {
    // const lat = document.getElementById('lat') as HTMLInputElement | null;
    // const lng = document.getElementById('lng') as HTMLInputElement | null;
    this.drawlayer = L.featureGroup({
      position: 'topright',
      collapsed: false,
    }).addTo(this.map);
    const drawPluginOptions = {
      position: 'topright',
      edit: {
        featureGroup: this.drawlayer,
        poly: {
          allowIntersection: false
        }
      },
      draw: {
        polyline: false,
        polygon: false,
        circle: false,
        rectangle: false,
        circlemarker: false,
        marker: {
          icon: new this.MyCustomMarker()
        }
      },
    };
    const drawControl = new L.Control.Draw(drawPluginOptions);
    this.map.addControl(drawControl);
    const app = this;
    this.map.on(L.Draw.Event.CREATED, function(e) {
      const type = e.layerType;
        const layer = e.layer;
      if (type === 'marker') {
        // lat.value = parseFloat(layer._latlng.lat).toFixed(6);
        // lng.value = parseFloat(layer._latlng.lng).toFixed(6);
        app.onClickOK(parseFloat(layer._latlng.lat).toFixed(6), parseFloat(layer._latlng.lng).toFixed(6));
        app.donviForm.controls.kinhdo.setValue(parseFloat(layer._latlng.lng).toFixed(6));
        app.donviForm.controls.vido.setValue(parseFloat(layer._latlng.lat).toFixed(6));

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

            app.onClickOK(parseFloat(layer._latlng.lat).toFixed(6), parseFloat(layer._latlng.lng).toFixed(6));
            app.donviForm.controls.kinhdo.setValue(parseFloat(layer._latlng.lng).toFixed(6));
            app.donviForm.controls.vido.setValue(parseFloat(layer._latlng.lat).toFixed(6));

            app.drawlayer.addLayer(layer);
          }
        });

      }
    });
    this.map.on(L.Draw.Event.DELETED, function(e) {
      e.layers.eachLayer(layer => {
        app.drawlayer.removeLayer(layer);
      });
    });

  }

  drawZoomControl() {
    this.map.zoomControl.setPosition('topleft');
    L.control.scale().addTo(this.map);

  }
  async setData() {
    const parentcode = this.donviForm.controls.donviCha.value;
    let res: any;
    let ma_dv = this.replaceSpace(this.donviForm.controls.maDonVi.value);
    this.donviForm.controls.maDonVi.setValue(ma_dv);
    console.log('tamp====', ma_dv)
    let maDonVi = ma_dv;//this.donviForm.controls.maDonVi.value.toString().replaceAll(' ', '');
    let tenDonVi = this.donviForm.controls.tenDonVi.value.toString().trimEnd().trimStart();
    let diachi = this.donviForm.controls.diachi.value.toString().trimEnd().trimStart();
    //todo: substring (20)
    let longitudeVal = this.replaceSpace(this.donviForm.controls.kinhdo.value);//.toString().replaceAll(' ', '');
    let kinhdo = "";
    if (longitudeVal) {
      let longitudeStr = longitudeVal.toString();
      kinhdo = longitudeStr
      if (longitudeStr.length > 50) {
        kinhdo = longitudeStr.substring(0, 50);
      }
    }
    let vido = "";
    let latitudeVal = this.replaceSpace(this.donviForm.controls.vido.value);//.toString().replaceAll(' ', '');
    if (latitudeVal) {
      let latitudeStr = latitudeVal.toString();
      vido = latitudeStr
      if (latitudeStr.length > 50) {
        vido = latitudeStr.substring(0, 50);
      }
    }
    //console.log(longitudeVal, latitudeVal)
    const sta = this.donviForm.controls.tinhtrang.value == true ? 'hoạt động' : 'không hoạt động';
    if (!this.ser.checkIfAllControlsAreValid(this.donviForm)) {
      this.ser.showInfo('Kiểm tra dữ liệu nhập !');
    }
    else {
      try {
        if (this.title == 'Thêm mới đơn vị') {
          debugger;
          res = await this.api.createOrganization(maDonVi, parentcode, tenDonVi, diachi, vido, kinhdo);
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this.dialogRef.close({ data: true });
          }
          else {
            if (res.msg != null && res.msg != '')
              this.ser.showWarn(res.msg);
            else
              this.ser.showWarn('Thêm mới không thành công!');
            this.modal = true;
          }
        } else {
          res = await this.api.updateOrganization(maDonVi, parentcode, tenDonVi, diachi, vido, kinhdo, sta);
          //str = 'Cập nhật thành công!';
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            this.dialogRef.close({ data: true });
          }
          else {
            this.ser.showWarn('Cập nhật không thành công!');
            this.modal = true;
          }
        }

      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.modal = true;
      }
    }
  }
  private replaceSpace(str) {
    return str.replace(/[" "]/g, "")
  }
  private onchkData() {
    let s = '';
    if (this.selected.maDonVi == '')
      {s = 'Chưa nhập mã đơn vị ';}
    else if (this.err !== '')
      {s += ' nhập sai kinh độ';}
    else if (this.errVido !== '')
      {s += ' nhập sai vĩ độ';}
    return s;
  }
  onChange() {
    this.toggleTwo = !this.toggleTwo;
    if (this.toggleTwo)
      {this.status = 'Hoạt động';}
    else
      {this.status = 'Không hoạt động';}
  }
  decimalFilter(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    const input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 8) {
      num.preventDefault();
    }

  }
  onchkNum(num: any) {
    const input = num.target.value;
    if (input > 108) {
      this.err = 'Số lớn hơn 108';
    }
    else if (input < 105 && input > 0) {
      this.err = 'Số nhỏ hơn 105';
    }
    else
      {this.err = '';}

  }
  decimalFilterVido(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    const input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 7) {
      num.preventDefault();
    }
  }
  onchkNumVido(num: any) {
    const input = num.target.value;
    if (input > 12) {
      this.errVido = 'Số lớn hơn 12';
    }
    else if (input < 10 && input > 0) {
      this.errVido = 'Số nhỏ hơn 10';
    }
    else
      {this.errVido = '';}
  }
  selectOption(e) {
    this.selectedCode = e;
  }
  loadMarkerOrg(data: any) {
    var to = new this.MyCustomMarker();
    // const lat = document.getElementById('lat') as HTMLInputElement | null;
    // const lng = document.getElementById('lng') as HTMLInputElement | null;
    // lat.value = data.lat;
    // lng.value = data.lng == undefined ? data.long : data.lng;
    let kinhdo = data.lng == undefined ? data.long : data.lng;
    const template = '<div style="font-size:10px; text-align:center; font-weight:bold; background:#0077b3; color:white"> Mã: ' + data.orgId + '</div>' +
      '<ul style="padding-left: 10px;font-size:10px;"><li style="font-size:10px;">Tên: ' + data.orgDescription +
      '</li><li style="font-size:10px;">Địa chỉ: ' + data.address + '</li><li style="font-size:10px;">Đơn vị cha : ' + data.parentCode + '</li><li style="font-size:10px;"> Tình trạng: ' + data.status + '</li></ul>';
    const marker = new L.marker([data.lat == '' || data.lat == null ? '' : parseFloat(data.lat), kinhdo == '' || kinhdo == null ? '' : parseFloat(kinhdo)])
      .addTo(this.map);
    marker.setIcon(to);
    this.drawlayer.addLayer(marker);
  }
  changeTooltip() {
    L.drawLocal = {
      draw: {
        toolbar: {
          actions: {
            title: 'Huỷ',
            text: 'Bỏ qua'
          },
          finish: {
            title: 'Đã chọn',
            text: 'Chọn'
          },
          undo: {
            title: '- your text-',
            text: '- your text-'
          },
          buttons: {
            polyline: '- your text-',
            polygon: '- your text-',
            rectangle: '- your text-',
            circle: '- your text-',
            marker: 'Nhấn vào để chọn marker',
            circlemarker: '- your text-'
          }
        },
        handlers: {
          circle: {
            tooltip: {
              start: '- your text-'
            },
            radius: '- your text-'
          },
          circlemarker: {
            tooltip: {
              start: '- your text-.'
            }
          },
          marker: {
            tooltip: {
              start: 'Kéo marker và thả vào vị trí'
            }
          },
          polygon: {
            tooltip: {
              start: '- your text-.',
              cont: '- your text-.',
              end: '- your text-.'
            }
          },
          polyline: {
            error: '<strong>Error:</strong> shape edges cannot cross!',
            tooltip: {
              start: 'Click to start drawing line.',
              cont: 'Click to continue drawing line.',
              end: 'Click last point to finish line.'
            }
          },
          rectangle: {
            tooltip: {
              start: '- your text-.'
            }
          },
          simpleshape: {
            tooltip: {
              end: 'Release mouse to finish drawing.'
            }
          }
        }
      },
      edit: {
        toolbar: {
          actions: {
            save: {
              title: 'Lưu điều chỉnh',
              text: 'Lưu'
            },
            cancel: {
              title: 'Bỏ qua điều chỉnh, Bỏ qua tất cả thay đổi',
              text: 'Bỏ qua'
            },
            clearAll: {
              title: 'Xoá hết layers',
              text: 'Xoá tất cả'
            }
          },
          buttons: {
            edit: 'Điều chỉnh layers',
            editDisabled: 'Không có layers để điều chỉnh',
            remove: 'Xoá layer',
            removeDisabled: 'Không có layers to xoá'
          }
        },
        handlers: {
          edit: {
            tooltip: {
              text: 'Kéo đơn vị để điều chỉnh.',
              // subtext: 'Click bỏ qua để huỷ điều chỉnh.'
            }
          },
          remove: {
            tooltip: {
              text: 'Nhấn vào đơn vị nào muốn xoá!'
            }
          }
        }
      }
    };
  }
  clickHandler(e) {
    const kinhdo = e.lng == undefined ? e.long : e.lng;
    if (e.lat !== null && kinhdo !== null) {
      this.map.panTo(new L.LatLng(e.lat, kinhdo));
      // this.changeColorMarker(e, this.layerOrg);
    }
  }
  async onClickOK(lat, lng) {
    let url = this.api.mapUrl;
    // const lat = //document.getElementById('lat') as HTMLInputElement | null;
    // const lng = //document.getElementById('lng') as HTMLInputElement | null;
    if (lat !== '' && lng !== '') {
      const res = await this.api.getViTri(url + 'lat=' + lat + '&lon=' + lng);//.then((res) => {
      let result = res;
      if (result) {
        const res = result.address.residential == null ? '' : result.address.residential + ', ';
        const duong = result.address.road == null ? '' : this.convertDuong(result.address.road) + ', ';
        const phuong = result.address.suburb == null ? '' : this.convertPhuong(result.address.suburb) + ', ';
        const quan = result.address.city_district == null ? '' : this.convertQuan(result.address.city_district) + ', ';
        const tp = result.address.city == null ? '' : this.convertCity(result.address.city);
        this.donviForm.controls.vido.setValue(parseFloat(result.lat).toFixed(6));
        this.donviForm.controls.kinhdo.setValue(parseFloat(result.lon).toFixed(6));
        this.donviForm.controls.diachi.setValue(res + duong + phuong + quan + tp);
      }
    }
    else
      {this.ser.showInfo('Chưa chọn toạ độ!');}
  }
  cancel() {

  }
  onChangeX(e) {
    this.modal = e;
  }
  convertPhuong(p: string) {
    const position = p.search('Ward');
    if (position == 0)
      {p = p.replace('Ward', 'Phường');}
    else {
      if (p.includes('Ward') || p.includes('ward')) {
        return 'Phường ' + p.substring(0, p.length - 4);
      }
    }
    return p;

  }
  convertQuan(q: string) {
    const position = q.search('District');
    if (position == 0) {
      if (q.includes('District') || q.includes('district')) {
        return q.replace('District', 'Quận');
      }
    }
    else {
      return 'Quận ' + q.substring(0, q.length - 8);
    }
    return q;

  }
  convertDuong(d: string) {
    if (d.includes('Street')) {
      return 'Đường ' + d.substring(0, d.length - 6);
    } else if (d.includes('Road'))
      {return 'Đường ' + d.substring(0, d.length - 4);}
    else
      {return d;}

  }
  convertCity(q: string) {
    const position = q.search('City');
    if (position == 0) {
      if (q.includes('City') || q.includes('City')) {
        return q.replace('City', 'Tp');
      }
    }
    else {
      return 'Tp ' + q.substring(0, q.length - 4);
    }
    return q;

  }
}
