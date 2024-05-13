import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { id } from '@cds/core/internal';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
declare var L: any;

@Component({
  selector: 'app-chitiet-tuyenduong',
  templateUrl: './chitiet-tuyenduong.component.html',
  styleUrls: ['./chitiet-tuyenduong.component.css']
})
export class ChitietTuyenduongComponent implements OnInit {
  content: any;
  dataUpdate = {
    id: -1,
    areaId: '',
    areaName: '',
    name: '',
    provinceId: '',
    provinceName: '',
    communeId: '',
    communeName: '',
    geometry: '',
    coordinate: '',
    description: '',
    districtId: '',
    districtName: '',
    pathWithType: '',
  };
  title = 'Cập nhật đơn vị';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  toggleTwo: boolean;
  err: string = '';
  modal: boolean = true;
  parentCode: any = [];
  selectedCode: 'aaaa';
  modelControl: string;
  donviHC: any;
  quyen: string;
  TheResult: string = 'true';
  selectedOption: string;
  closeX: boolean = false;
  mediaForm: FormGroup;
  khuvucSelect: any;
  lat_Map: any;
  lng_Map: any;
  drawlayer: any;
  layerOrg: any = [];
  map: any;
  markerGroup: any = [];
  don_vi: any = [];
  province_info: any = [];
  district_info: any = [];
  commune_info: any = [];
  vung: any = [];
  khuvuc: any = [];

  baseMaps: any;
  availableOptions: [
    { id: '1', name: 'Option A' },
    { id: '2', name: 'Option B' },
    { id: '3', name: 'Option C' }
  ]
  opts: any;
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
  redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
  yellowIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-yellow.png',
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
  myGeometry = { "type": "Feature", "properties": { "styletype": "plolynline" }, "geometry": { "type": "LineString", "coordinates": [[7.733173370361327, 49.430849608682294], [7.733860015869141, 49.426941961888886], [7.737636566162109, 49.42448556744801], [7.740211486816405, 49.42281068254586], [7.745189666748046, 49.42180572416235], [7.752056121826173, 49.42046574763481], [7.761497497558593, 49.42113574047233], [7.765102386474609, 49.424150595041276], [7.768878936767578, 49.42783516574023], [7.766647338867188, 49.432635857835486], [7.764244079589844, 49.43620816100795]] } };


  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data,
    private ser: ShareDataService, private api: ApiService,
    private _clrDialogService: ClrDialogRef<ChitietTuyenduongComponent>) {
    this.content = data.content;
    console.log('this.content ', this.content);
    this.mediaForm = this.fb.group({
      donviHC: [null, [
      ]],
      tenDuong: ['', [
        Validators.required,
        Validators.maxLength(200),
      ]],
      toado: ['', [
        Validators.required,

      ]],

      ghichu: ['', [

      ]],

      khuvucSelect: [null, [
      ]],




    })
  }

  ngOnInit(): void {
    if (this.title == 'Cập nhật tuyến đường') {
      this.dataUpdate = this.content.data;
      console.log('ngOnInit this.dataUpdate ', this.dataUpdate);
    }
    this.refresh_Org()
    this.loadBanDo();
    setTimeout(() => {
      this.loadToolbar(this.title);







    }, 500);

    if (this.title === 'Thêm mới tuyến đường') {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;

      this.mediaForm.controls.donviHC.setValue('');
      this.mediaForm.controls.tenDuong.setValue('');
      this.mediaForm.controls.toado.setValue('');
      this.mediaForm.controls.ghichu.setValue('');
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.donviHC = { orgId: this.content.data.provinceId, orgDescription: this.content.data.provinceName };
      this.mediaForm.controls.tenDuong.setValue(this.content.data.name);
      this.mediaForm.controls.toado.setValue(this.content.data.coordinate);
      this.mediaForm.controls.ghichu.setValue(this.content.data.description);



    }
  }

  loadBanDo() {
    setTimeout(() => {
      this.map = L.map('map', {
        center: [10.7852677, 106.6931637],
        // center: [21.018157057295383, 105.82952499476961],
        zoom: 15,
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
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    this.drawlayer = L.featureGroup({
      position: 'topright',
      collapsed: false,
    }).addTo(this.map);
    this.map.addControl(new L.Control.Draw({
      position: 'topright',
      edit: {
        featureGroup: this.drawlayer,
        poly: {
          allowIntersection: false
        }
      }
      ,
      draw: {
        polyline: {
          shapeOptions: {
            color: '#f357a1',
            weight: 10
          }
        },
        polygon: {
          allowIntersection: false,
          drawError: {
            color: '#e1e100', // Color the shape will turn when intersects
            message: '<strong>Oh snap!<strong> you can\'t draw that!' // Message that will show when intersect
          },
          shapeOptions: {
            color: '#3d7d0c'
          },
          showArea: true
        },
        rectangle: {
          shapeOptions: {
            color: '#0000FF'
          }
        },
        circle: false,
        //polyline: false,
        // polygon: false,
        // rectangle: false,
        marker: false,
        circlemarker: false
      }
    }));
    var app = this;


    this.map.on(L.Draw.Event.CREATED, function (e) {

      const toado = document.getElementById('toado') as HTMLInputElement | null;
      var polygon = [];
      var jsonObj_lng_lat = [];
      var type = e.layerType,
        layer = e.layer;
      // console.log(layer._latlng, type);
      if (type === 'marker') {
        // layer.bindPopup('A popup!');
        lat.value = parseFloat(layer._latlng.lat).toFixed(6);
        lng.value = parseFloat(layer._latlng.lng).toFixed(6);
        app.drawlayer.addLayer(layer);
      }
      else if (type === 'polyline') {
        polygon = [];
        if (layer._latlngs != undefined && layer._latlngs.length > 0) {
          for (var i = 0; i < layer._latlngs.length; i++) {
            polygon.push([layer._latlngs[i].lng, layer._latlngs[i].lat])
          }
        }

        app.drawlayer.addLayer(layer);
      }
      if (polygon.length > 0) {
        for (var i = 0; i < polygon.length; i++) {
          var tmp_values = [];
          jsonObj_lng_lat.push(polygon[i]);
        }
        //jsonObj_lng_lat.push([latlngs[0].lng, latlngs[0].lat]);
        console.log(jsonObj_lng_lat);
      }

      console.log('jsonObj_lng_lat ', jsonObj_lng_lat);
      // app.dataUpdate.coordinate = [];
      // app.dataUpdate.coordinate = jsonObj_lng_lat;
      // app.mediaForm.controls.toado.setValue(JSON.stringify(jsonObj_lng_lat));
      // console.log('map. dataUpdate: ', app.dataUpdate);
      // toado.value = JSON.stringify(jsonObj_lng_lat);


      app.dataUpdate.coordinate = '';
      app.dataUpdate.coordinate = JSON.stringify(jsonObj_lng_lat);
      app.mediaForm.controls.toado.setValue(JSON.stringify(jsonObj_lng_lat));
      console.log('map. dataUpdate: ', app.dataUpdate);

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

    if (this.title == 'Cập nhật tuyến đường') {
      this.dataUpdate = this.content.data;
      console.log('JSON.parse(this.content.data.coordinate) ', JSON.parse(this.content.data.coordinate));

      if (JSON.parse(this.content.data.coordinate).length > 0) {
        var toado = JSON.parse(this.content.data.coordinate)[0];

        console.log('toado ', [toado[1], toado[0]]);
        this.map.setView([toado[1], toado[0]], 14);
      }

      console.log('JSON.parse(this.content.data.coordinate) ', JSON.parse(this.content.data.coordinate));
      this.myGeometry.geometry.coordinates = JSON.parse(this.content.data.coordinate);
      this.showPolygon(this.myGeometry);
    }
  }



  async setData() {

    if (this.title == 'Cập nhật tuyến đường') {
      try {
        this.dataUpdate.provinceId = this.donviHC.orgId ?? '';
        this.dataUpdate.provinceName = this.donviHC.orgDescription ?? '';

        if (this.mediaForm.controls.khuvucSelect.value != null) {
          this.dataUpdate.areaId = this.mediaForm.controls.khuvucSelect.value._id;
          this.dataUpdate.areaName = this.mediaForm.controls.khuvucSelect.value.name;
        }
        else {
          this.dataUpdate.areaId = 'areaId';
          this.dataUpdate.areaName = 'areaName';
        }

        this.dataUpdate.geometry = ''
        // this.vung.forEach(e => {
        //   if (e.isSelect == true) {
        //     this.dataUpdate.geometry.push({ id: e._id, name: e.name });
        //   }
        // })


        this.dataUpdate.name = this.mediaForm.controls.tenDuong.value.toString();
        this.dataUpdate.description = this.mediaForm.controls.ghichu.value ?? '';
        console.log('dataUpdate: ', this.dataUpdate);

        const res = await this.api.updateTuyenDuong(this.dataUpdate);
        if (res.code === 1) {
          this.ser.showSuccess('Cập nhật thành công!');
          this._clrDialogService.close({ data: true });
        }
        else {
          this.ser.showWarn('Cập nhật không thành công!');
          this.modal = true;
        }

      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.modal = true;
      }
    }
    else {
      try {
        console.log('his.mediaForm.controls: ', this.mediaForm.controls);

        this.dataUpdate.provinceId = this.donviHC.orgId ?? '';
        this.dataUpdate.provinceName = this.donviHC.orgDescription ?? '';
        this.dataUpdate.name = this.mediaForm.controls.tenDuong.value.toString();
        this.dataUpdate.description = this.mediaForm.controls.ghichu.value ?? '';

        if (this.mediaForm.controls.khuvucSelect.value != null) {
          this.dataUpdate.areaId = this.mediaForm.controls.khuvucSelect.value._id;
          this.dataUpdate.areaName = this.mediaForm.controls.khuvucSelect.value.name;
        }
        else {
          this.dataUpdate.areaId = 'areaId';
          this.dataUpdate.areaName = 'areaName';
        }

        this.dataUpdate.geometry = '';
        // this.vung.forEach(e => {
        //   if (e.isSelect == true) {
        //     this.dataUpdate.geometry.push({ id: e._id, name: e.name });
        //   }
        // })

        console.log('this.dataUpdate ', this.dataUpdate);

        const res = await this.api.addTuyenDuong(this.dataUpdate);
        if (res.code === 1) {
          this.ser.showSuccess('Cập nhật thành công!');
          this._clrDialogService.close({ data: true });
        }
        else {
          this.ser.showWarn('Cập nhật không thành công!');
          this.modal = true;
        }

      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.modal = true;
      }
    }





  }
  // private onchkData() {
  //   let s: string = '';
  //   if (this.donviHC.donviHC == '')
  //     s = 'Chưa nhập mã quyền ';
  //   return s;
  // }
  onChange(e) {
    this.modal = e;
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
  }
  decimalFilterVido(num: any) {
    const reg = /^-?\d*(\.\d{0,4})?$/;
    let input = num.target.value + String.fromCharCode(num.charCode);;
    if (!reg.test(input) || input.length > 7) {
      num.preventDefault();
    }
  }
  selectOption(e) {
    console.log('selectOption e ', e);
    // this.selectedCode = e;
  }
  firstNameChanged(e) {
    console.log('this.donviHC ', this.donviHC)
  }

  showPolygon(data: any) {
    console.log('data showPolygon ', data);
    var geoJsonGroup = L.geoJson(data, {
      style: function (feature) {
        if (feature.properties.styletype === 'plolynline') {
          console.log(feature.properties.styletype);
          return { color: '#f357a1', weight: 10 };
        } else {
          return { color: '#0258f5', weight: 10 };
        }
      }
    });
    this.drawlayer.addLayer(geoJsonGroup);
    // this.addNonGroupLayers(geoJsonGroup, this.drawlayer);
  }

  addNonGroupLayers(sourceLayer: any, targetGroup: any) {
    if (sourceLayer instanceof L.LayerGroup) {
      sourceLayer.eachLayer(function (layer) {
        this.addNonGroupLayers(layer, targetGroup);
      });
    } else {
      targetGroup.addLayer(sourceLayer);
    }
  }

  async refresh_Org() {
    const res = await this.api.getAllOrganizations();
    // const resVung = await this.api.getVung();
    // const resKhuVuc = await this.api.getKhuVuc();

    // resVung.data.forEach(e => {
    //   e.isSelect = false;
    // })


    // this.vung = resVung.data;
    // this.khuvuc = resKhuVuc.data;

    // console.log('this.vung ', this.vung);
    // console.log('this.khuvuc ', this.khuvuc);

    console.log('res.data ', res.data);
    var temp = [];
    this.province_info = [];
    for (let index = 0; index < res.data.length; index++) {
      const entry = res.data[index];
      // if (!entry.parent_code)
      //   this.province_info.push({ orgId:entry.orgId,
      //     parentCode:entry.parentCode,
      //     orgDescription:entry.orgDescription,
      //     createdOn:entry.createdOn,
      //     modifiedOn:entry.modifiedOn,
      //     address:entry.address,
      //     lat:entry.lat,
      //     lng:entry.lng,
      //     createdBy:entry.createdBy,
      //     status:entry.status,
      //     orgCode:entry.orgCode,
      //     parentCodeId:entry.parentCodeId
      //     , children: [] });
      // else {
      //   if (entry.parent_code && (entry.type === 'huyen' || entry.type === 'thanh-pho' || entry.type === 'quan' || entry.type === 'thi-xa'))
      //     this.district_info.push({ id: entry._id, code: entry.code, parent_code: entry.parent_code, name_with_type: entry.name_with_type, coordinates: entry.coordinates, text: entry.path_with_type, children: [] });
      //   else
      //     this.commune_info.push({ id: entry._id, code: entry.code, parent_code: entry.parent_code, name_with_type: entry.name_with_type, text: entry.path_with_type, coordinates: entry.coordinates });
      // }


      temp.push({
        orgId: entry.orgId,
        parentCode: entry.parentCode,
        orgDescription: entry.orgDescription,
        createdOn: entry.createdOn,
        modifiedOn: entry.modifiedOn,
        address: entry.address,
        lat: entry.lat,
        lng: entry.lng,
        createdBy: entry.createdBy,
        status: entry.status,
        orgCode: entry.orgCode,
        parentCodeId: entry.parentCodeId,
        isChecked: false
        , children: []
      });
      if (entry.parentCodeId === 0) {
        this.province_info.push({
          orgId: entry.orgId,
          parentCode: entry.parentCode,
          orgDescription: entry.orgDescription,
          createdOn: entry.createdOn,
          modifiedOn: entry.modifiedOn,
          address: entry.address,
          lat: entry.lat,
          lng: entry.lng,
          createdBy: entry.createdBy,
          status: entry.status,
          orgCode: entry.orgCode,
          parentCodeId: entry.parentCodeId
          , children: []
        });
      }
    }

    this.createTreeProvince(this.province_info, temp);




    console.log('this.province_info ', this.province_info);

    // this.district_info.forEach(d => {
    //   this.commune_info.forEach(c => {
    //     if (d.code == c.parent_code) {
    //       d.children.push(c);
    //     }
    //   })
    // })

    // this.province_info.forEach(p => {
    //   this.district_info.forEach(d => {
    //     if (p.code == d.parent_code) {
    //       p.children.push(d);
    //     }
    //   })
    // })

    // if (this.title == 'Cập nhật tuyến đường') {
    //   this.khuvucSelect = this.khuvuc.find(e => e._id === this.content.data.areaId);
    //   this.mediaForm.controls.khuvucSelect.setValue(this.khuvuc.find(e => e._id === this.content.data.areaId));

    // this.dataUpdate.geometry.forEach(g => {
    //   this.vung.forEach(e => {
    //     if (e._id === g.id) {
    //       e.isSelect = true;
    //     }
    //   })
    // })

    // }

  }

  selectOrg(e) {
    console.log(e);
  }

  openDonVi(donviSelect) {
    this.donviHC = donviSelect;
    this.mediaForm.controls.donviHC = donviSelect;

    console.log(donviSelect.lat + " " + donviSelect.lng);
    this.map.panTo(new L.LatLng(donviSelect.lat, donviSelect.lng));
  }

  createTreeProvince(tree, data) {
    tree.forEach(element => {
      data.forEach(e => {
        if (e.isChecked == false && e.parentCodeId === element.orgCode) {
          e.isChecked = true;
          element.children.push(e);
          this.createTreeProvince([e], data);
        }
      });

    });
  }



  getChildren = (item) => {
    console.log('getChildren ',item);
    console.log('getChildren ',this.province_info);
    return item.children};

}
