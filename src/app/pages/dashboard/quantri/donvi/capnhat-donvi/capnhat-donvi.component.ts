import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClrDialogRef, CLR_DIALOG_DATA } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
declare var L: any;
@Component({
  selector: 'app-capnhat-donvi',
  templateUrl: './capnhat-donvi.component.html',
  styleUrls: ['./capnhat-donvi.component.css']
})
export class CapnhatDonviComponent implements OnInit {
  content: any;
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  toggleTwo: boolean = true;
  err: string = '';
  errVido: string = '';
  parentCode: any = [];
  selectedCode: any;
  selected: any;
  donvi: string;
  TheResult: string = 'true';
  selectedOption: string;
  donviForm: FormGroup;
  modal: boolean = true;
  map: any;
  baseMaps: any;
  lat_Map: any;
  lng_Map: any;
  drawlayer: any;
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


  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService,
    public dialogRef: ClrDialogRef<CapnhatDonviComponent>, private api: ApiService) {
    this.content = data.content;
    this.donviForm = this.fb.group({
      donviCha: ['', [
        Validators.required,
        // Validators.minLength(3),
        // Validators.maxLength(12)
      ]],
      maDonVi: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(12),
      ]],
      tenDonVi: ['', [
        Validators.required,
        Validators.maxLength(45),
      ]],

      diachi: ['', [
        // Validators.required,
        Validators.maxLength(80),
        // Validators.pattern('^((\\+91-?)|0)?[0-9]{10}$'),
        // passwordMatchValidator('password')
      ]],
      kinhdo: ['', [
        // Validators.required,
        Validators.min(102),
        Validators.max(110),
        // Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'),

        // passwordMatchValidator('password')
      ]],
      vido: ['', [
        Validators.min(8),
        Validators.max(24),
      ]],
      tinhtrang: ['', []],
    })

  }

  ngOnInit(): void {
    //  console.log(this.content)
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.status = 'hoạt động';
      // this.donvi = 'false';
      this.toggleTwo = true;
      this.content.prCode.forEach((d, idx) => {
        this.parentCode.push({ Value: idx, Text: d })
      })
      this.selectedCode = this.parentCode[0].Text;
      // console.log(this.content.prCode, this.parentCode);
      this.donviForm.controls.donviCha.setValue('');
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
      // this.donvi = 'disabled';
      this.donviForm.get('maDonVi').disable();
      this.toggleTwo = this.content.data.status;
      this.status = this.toggleTwo == true ? 'hoạt động' : 'không hoạt động';
      this.content.prCode.forEach((d, idx) => {
        // if(d.parentCode == this.content.data.parentCode)
        this.parentCode.push({ Value: idx, Text: d })
      });
      // console.log(this.content.prCode, this.parentCode, this.content.data.parentCode)
      this.selectedCode = this.content.data.parentCode;

      this.donviForm.controls.donviCha.setValue(this.content.data.parentCode);
      this.donviForm.controls.maDonVi.setValue(this.content.data.orgId);
      this.donviForm.controls.tenDonVi.setValue(this.content.data.orgDescription);
      this.donviForm.controls.diachi.setValue(this.content.data.address == null ? null : this.content.data.address);
      this.donviForm.controls.kinhdo.setValue(this.content.data.lng == null ? null : this.content.data.lng);
      this.donviForm.controls.vido.setValue(this.content.data.lat == null ? null : this.content.data.lat);
      this.donviForm.controls.tinhtrang.setValue(this.content.data.status);

    }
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
    // console.log(this.selectedCode)
  }
  loadBanDo() {
    setTimeout(() => {
      this.map = L.map('map', {
        center: [10.7852677, 106.6931637],
        zoom: 13,
        layers: [this.osm]
      });
      this.baseMaps = {
        "StreetMap": this.osm,
      };
      this.layerControl = L.control.layers(this.baseMaps).addTo(this.map);
    }, 100);
    //  this.map.on
  }
  loadToolbar(t: any) {
    this.drawlayer = L.featureGroup({
      position: 'topright',
      collapsed: false,
    }).addTo(this.map);
    var drawPluginOptions = {
      position: 'topright',
      edit: {
        featureGroup: this.drawlayer,
        poly: {
          allowIntersection: false
        }
      },
      // collapsed: false,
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
    var drawControl = new L.Control.Draw(drawPluginOptions);
    this.map.addControl(drawControl);
    var app = this;
    this.map.on(L.Draw.Event.CREATED, function (e) {
      const lat = document.getElementById('lat') as HTMLInputElement | null;
      const lng = document.getElementById('lng') as HTMLInputElement | null;
      var type = e.layerType,
        layer = e.layer;
      // console.log(layer._latlng, type);
      if (type === 'marker') {
        // layer.bindPopup('A popup!');
        lat.value = parseFloat(layer._latlng.lat).toFixed(6);
        lng.value = parseFloat(layer._latlng.lng).toFixed(6);
        app.drawlayer.addLayer(layer);
      }
    });

    this.map.on(L.Draw.Event.EDITED, function (e) {
      const lat = document.getElementById('lat') as HTMLInputElement | null;
      const lng = document.getElementById('lng') as HTMLInputElement | null;
      var layers = e.layers;
      if (layers) {
        layers.eachLayer(function (layer) {
          //   console.log(layer);
          if (layer._latlng) {
            lat.value = parseFloat(layer._latlng.lat).toFixed(6);
            lng.value = parseFloat(layer._latlng.lng).toFixed(6);
            app.drawlayer.addLayer(layer);
          }
        });

      }
    });
    this.map.on(L.Draw.Event.DELETED, function (e) {
      e.layers.eachLayer(layer => {
        // console.log(layer)
        app.drawlayer.removeLayer(layer);
      });
    })

  }

  drawZoomControl() {
    this.map.zoomControl.setPosition('topleft');
    L.control.scale().addTo(this.map);

  }
  async setData() {
    let parentcode = this.donviForm.controls.donviCha.value;

    // console.log(parentcode);
    let res: any;
    let maDonVi = this.donviForm.controls.maDonVi.value;
    let tenDonVi = this.donviForm.controls.tenDonVi.value;
    let diachi = this.donviForm.controls.diachi.value;
    let kinhdo = this.donviForm.controls.kinhdo.value == null ? null : this.donviForm.controls.kinhdo.value.toString();
    let vido = this.donviForm.controls.vido.value == null ? null : this.donviForm.controls.vido.value.toString();
    if (!this.ser.checkIfAllControlsAreValid(this.donviForm)) {
      this.ser.showInfo("Kiểm tra dữ liệu nhập !");
    }
    else {
      try {
        if (this.title == 'Thêm mới đơn vị') {
          res = await this.api.createOrganization(maDonVi, parentcode, tenDonVi, diachi, vido, kinhdo);
          // str = 'Thêm mới thành công!';
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            //this.modal = false;
            // this.ser.transferData('InsertDonvi', true);
            this.dialogRef.close({ data: true });
          }
          else {
            this.ser.showWarn('Thêm mới không thành công! ');
            this.modal = true;
          }
        } else {
          res = await this.api.updateOrganization(maDonVi, parentcode, tenDonVi, diachi, vido, kinhdo, this.status);
          //str = 'Cập nhật thành công!';
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            // this.modal = false;
            //this.ser.transferData('InsertDonvi', true);
            this.dialogRef.close({ data: true });
          }
          else {
            this.ser.showWarn('Cập nhật không thành công! ');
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
  private onchkData() {
    let s: string = '';
    if (this.selected.maDonVi == '')
      s = 'Chưa nhập mã đơn vị ';
    else if (this.err !== '')
      s += ' nhập sai kinh độ';
    else if (this.errVido !== '')
      s += ' nhập sai vĩ độ';
    return s;
  }
  onChange() {
    // console.log(this.toggleTwo, this.status)
    this.toggleTwo = !this.toggleTwo;
    if (this.toggleTwo)
      this.status = 'hoạt động';
    else
      this.status = 'không hoạt động';
  }
  decimalFilter(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 8) {
      num.preventDefault();
    }

  }
  onchkNum(num: any) {
    let input = num.target.value;
    if (input > 108) {
      this.err = 'Số lớn hơn 108'
    }
    else if (input < 105 && input > 0) {
      this.err = 'Số nhỏ hơn 105'
    }
    else
      this.err = '';
    //  console.log(input)
  }
  decimalFilterVido(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 7) {
      num.preventDefault();
    }
  }
  onchkNumVido(num: any) {
    // console.log(num.target.value)
    let input = num.target.value;
    if (input > 12) {
      this.errVido = 'Số lớn hơn 12'
    }
    else if (input < 10 && input > 0) {
      this.errVido = 'Số nhỏ hơn 10'
    }
    else
      this.errVido = '';
  }
  selectOption(e) {
    // console.log(e)
    this.selectedCode = e;

  }
  loadMarkerOrg(data: any) {
    console.log('marker :', data);
    var to = new this.MyCustomMarker();
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    lat.value = data.lat;
    lng.value = data.lng == undefined ? data.long : data.lng;
    let kinhdo = data.lng == undefined ? data.long : data.lng;
    const template = '<div style="font-size:10px; text-align:center; font-weight:bold; background:#0077b3; color:white"> Mã: ' + data.orgId + '</div>' +
      '<ul style="padding-left: 10px;font-size:10px;"><li style="font-size:10px;">Tên: ' + data.orgDescription +
      '</li><li style="font-size:10px;">Địa chỉ: ' + data.address + '</li><li style="font-size:10px;">Đơn vị cha : ' + data.parentCode + '</li><li style="font-size:10px;"> Tình trạng: ' + data.status + '</li></ul>';
    var marker = new L.marker([data.lat == '' || data.lat == null ? '' : parseFloat(data.lat), kinhdo == '' || kinhdo == null ? '' : parseFloat(kinhdo)])
      // .bindPopup(template)
      .addTo(this.map);
    marker.setIcon(to);
    // this.layerOrgs.push(marker);
    this.drawlayer.addLayer(marker);
    //  console.log('marker :', this.layerOrg);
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
    let kinhdo = e.lng == undefined ? e.long : e.lng;
    if (e.lat !== null && kinhdo !== null) {
      this.map.panTo(new L.LatLng(e.lat, kinhdo));
      // this.changeColorMarker(e, this.layerOrg);
    }
  }
  async onClickOK() {
    let url = this.api.mapUrl;
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    console.log(lat.value, lng.value)
    if (lat.value !== '' && lng.value !== '') {
      // console.log(this.lat_Map);
      const res = await this.api.getViTri(url + 'lat=' + lat.value + '&lon=' + lng.value);//.then((res) => {
      let result = res;
      console.log(result);
      if (result) {
        let res = result.address.residential == null ? '' : result.address.residential + ', ';
        let duong = result.address.road == null ? '' : this.convertDuong(result.address.road) + ', ';
        let phuong = result.address.suburb == null ? '' : this.convertPhuong(result.address.suburb) + ', ';
        let quan = result.address.city_district == null ? '' : this.convertQuan(result.address.city_district) + ', ';
        let tp = result.address.city == null ? '' : this.convertCity(result.address.city);

        this.donviForm.controls.vido.setValue(parseFloat(result.lat).toFixed(6));
        this.donviForm.controls.kinhdo.setValue(parseFloat(result.lon).toFixed(6));
        this.donviForm.controls.diachi.setValue(res + duong + phuong + quan + tp);
      }
    }
    else
      this.ser.showInfo("Chưa chọn toạ độ!");
  }
  cancel() {

  }
  convertPhuong(p: string) {
    let position = p.search("Ward");
    if (position == 0)
      p = p.replace("Ward", "Phường")
    else {
      if (p.includes('Ward') || p.includes('ward')) {
        return 'Phường ' + p.substring(0, p.length - 4);
      }
    }
    return p;

  }
  convertQuan(q: string) {
    let position = q.search("District");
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
      return 'Đường ' + d.substring(0, d.length - 4);
    else
      return d;

  }
  convertCity(q: string) {
    let position = q.search("City");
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
