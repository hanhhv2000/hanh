import { Component, OnInit, Inject } from '@angular/core';
import { CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
declare var L: any;
@Component({
  selector: 'app-cammera-chinh',
  templateUrl: './cammera-chinh.component.html',
  styleUrls: ['./cammera-chinh.component.css']
})
export class CammeraChinhComponent implements OnInit {
  content: any;
  title: string;
  map: any;
  baseMaps: any;
  lat_Map: any;
  lng_Map: any;
  drawlayer: any;
  modal: boolean = true;
  thisIsTheResult: any = {};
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
      iconUrl: '../../../../../../assets/imgs/marker_camera.png'//iconDonvi.svg'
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
  constructor(@Inject(CLR_DIALOG_DATA) public data, private ser: ShareDataService, public dialogRef: ClrDialogRef<CammeraChinhComponent>, private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    this.loadBanDo();
    setTimeout(() => {
      this.loadToolbar(this.content.title);
      this.changeTooltip();
    }, 500);
    if (this.content.title == 'Cập nhật') {
      setTimeout(() => {
        this.loadMarkerOrg(this.content.data);
        this.clickHandler(this.content.data);
      }, 500);
    }
    // console.log(this.content)
    // }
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
    // console.log(t)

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

      }
      // this.dialogRef.close(result);
      // };
    }
    else
      this.ser.showInfo("Chưa chọn toạ độ!");
  }
  async setData() {
    let url = this.api.mapUrl;
    const lat = document.getElementById('lat') as HTMLInputElement | null;
    const lng = document.getElementById('lng') as HTMLInputElement | null;
    // console.log(lat.value, lng.value)
    if (lat.value !== '' && lng.value !== '') {
      // console.log(this.lat_Map);
      const res = await this.api.getViTri(url + 'lat=' + lat.value + '&lon=' + lng.value);//.then((res) => {
      let result = res;
      console.log(result);
      if (result) {
        setTimeout(() => {
          this.thisIsTheResult = {
            lat: result.address.lat,
            long: result.address.lng,
            address: result.address
          };
        }, 500);
        this.dialogRef.close({ data: result })

        // this.modal = false;
      }
      //  }
      // this.dialogRef.close(result);
      // };
    }
    else
      this.ser.showInfo("Chưa chọn toạ độ!");
  }

}
