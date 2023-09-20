import { Component, OnInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { ShareDataService } from '../../share-data.service';
import { AuthService } from 'src/app/services/auth.service';
import { GridType, GridsterConfig, GridsterItem } from 'angular-gridster2';
import { share_layoutConfigCam } from '../../share-data';
import { ClrDialogService } from 'clr-dialog';
import { MapComponent } from '../dialogs/map/map.component';
import { AppConfigService } from 'src/app/services/app-config.service';
declare var L: any;
@Component({
  selector: 'app-bando',
  templateUrl: './bando.component.html',
  styleUrls: ['./bando.component.css']
})

export class BandoComponent implements OnInit {
  @ViewChildren('grdCam', { read: ElementRef }) grdCam!: QueryList<ElementRef>;
  dashboard: Array<GridsterItem>;
  playerConfig: any = [];
  dataList: any = [];
  orgList: any = [];
  cameraList: any = [];
  groupCamera: any = [];
  dataOrg: any = [];
  onUpdate: any = [];
  cameraName: any = [];
  camParent: any = [];
  orgParent: any = [];
  getChildren: any;
  selected: any = [];
  layerOrg: any = [];
  map: any;
  markerGroup: any = [];
  baseMaps: any;
  opts: any;
  selectedOption: boolean;
  dataCamera: any = [];
  markerGroupCam: any = [];
  col: number = 1;
  row: number = 1;
  modeHLS: string;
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
  options: GridsterConfig = {
    gridType: GridType.Fit,
    margin: 2,
    setGridSize: true,
    enableEmptyCellDrop: true,
    dropOverItems: false,
    enableEmptyCellClick: true,
    useTransformPositioning: true,
    displayGrid: 'always',
    disableScrollHorizontal: true,
    disableScrollVertical: true,
    resizable: {
      enabled: true
    },
    draggable: {
      enabled: true,
    },
    swap: true,
    pushItems: true,
    maxCols: this.col,
    maxRows: this.row,
    // compactType: 'none'
  };
  constructor(private api: ApiService, private ser: ShareDataService,
    private auth: AuthService,
    private _clrDialogService: ClrDialogService,
    private globalApp: AppConfigService) { }

  ngOnInit(): void {
    this.loadBanDo();
    this.getAllOrg();
    setTimeout(() => {
      this.GetAllCameras();
    }, 100);

    this.getChildren = (folder) => folder.files;
    this.opts = 'option1';
    this.selectedOption = true;

    // this.ser.transferData('Live', true);

    // console.log(this.getChildren)
    // this.GetAllCameras();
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
  async getAllOrg() {
    this.orgList = [];
    const res = await this.api.getAllOrganizations();
    // console.log(res);
    if (res.code === 1) {
      this.orgList = res.data;
      // console.log(this.orgList)
      let temp: any = this.orgList
      this.dataOrg = this.getNestedChildren(temp, "");
      console.log(this.dataOrg)
    }
  }
  async getAllCam() {
    try {
      const res = await this.api.getAllCameras(false);
      // console.log(res.data);
      if (res.code == 1) {
        this.cameraList = res.data
        let temp: any = this.cameraList
        // this.dataCamera = this.getNestedChildren(temp, "");
        console.log(this.cameraList);
      }
    } catch (e) {

    }
  }
  loadMarkerOrg(data: any) {
    // this.markerGroup = [];
    var temp: any;
    temp = this.orgList.filter(item => item.orgId.includes(data))[0];
    var id = data;// + this.markerGroup.length < 1 ? id = 0 :this.markerGroup[this.markerGroup.length - 1]._id + 1;
    const template = '<div style="width:100%">' +
      '<div style="font-size:12px; text-align:center;  font-weight:bold; background:#0077b3; color:white; border-radius: 5px 5px 0px 0px;height:20px; line-height: 20px;"> Mã: ' + temp.orgId + '</div>' +
      '<div style="padding-left: 5px; border-color: #0077b3; border-bottom: 0.01rem solid;border-left: 0.01rem solid; border-right: 0.01rem solid;>' +
      '<ul style="padding-left: 10px;font-size:10px;">' +
      '<li style="font-size:10px;">Tên: <span style="color:#4d0019;">' + temp.orgDescription + '</span></li>' +
      '<li style="font-size:10px;">Địa chỉ: <span style="color:#4d0019;">' + temp.address + '</span></li>' +
      '<li style="font-size:10px;">Đơn vị cha : <span style="color:#4d0019;">' + temp.parentCode + '</span></li>' +
      '<li style="font-size:10px;"> Tình trạng: <span style="color:#4d0019;">' + temp.status + '</span></li></ul> </div></div>';
    var marker = new L.marker([temp.lat == '' || temp.lat == null ? '' : parseFloat(temp.lat), temp.lng == '' || temp.lng == null ? '' : parseFloat(temp.lng)])
      .bindPopup(template)
      .addTo(this.map);
    marker.setIcon(this.blueIcon);
    marker._id = id;
    this.map.addLayer(marker);
    this.markerGroup.push(marker);
    this.map.panTo(new L.LatLng(temp.lat, temp.lng));
    //    console.log('marker :', this.markerGroup);
  }
  loadMarkerCamera(data: any) {
    //console.log(data);
    var marker;
    var temp: any;
    temp = this.cameraList.filter(item => item.cameraId.includes(data))[0];
    // console.log(temp);
    let mauIcon = temp.output.hls.status == 1 ? this.blueIcon : temp.output.hls.status == 2 ? this.yellowIcon : this.redIcon;
    //let tt = temp.output.hls.status == 1 ? 'T' : temp.output.hls.status == 2 ? this.yellowIcon : this.redIcon;
    const _this = this;
    const template = '<div style=" width:100%; ">' +
      '<div style="font-size:12px; text-align:center;  font-weight:bold; background:#0077b3; color:white; border-radius: 5px 5px 0px 0px;height:20px; line-height: 20px;"> Mã camera: ' + temp.cameraId + '</div>' +
      '<div style="padding-left: 5px; border-color: #0077b3; border-bottom: 0.01rem solid;border-left: 0.01rem solid; border-right: 0.01rem solid;>' +
      '<ul style="padding-left: 10px; font-size:10px">' +
      '<li style="font-size:10px;">Tên: <span style="color:#4d0019;"> ' + temp.cameraDescription + '</span></li>' +
      '<li style="font-size:10px;">Địa chỉ: <span style="color:#4d0019;">' + temp.address + '</span></li>' +
      '<li style="font-size:10px;">Dịch vụ : <span style="color:#4d0019;">' + temp.serviceIds.toString() + '</span></li>' +
      '<li style="font-size:10px;"> Chủng loại: <span style="color:#4d0019;">' + temp.brand + '</span></li> ' +
      // '<li style="font-size:10px;"> Tình trạng: <span style="color:#4d0019;">' + temp.brand + '</span></li> ' +
      // '<li style="font-size:10px;display: flex; flex-wrap: wrap;"> Luồng stream: ' + temp.input.rtsp + '</li> ' +
      // '<li style="font-size:10px;display: flex; flex-wrap: wrap;"> Luồng HLS: ' + temp.output.hls.link + '</li> </ul>' +
      '</div><button class="button1_' + data + '" style="background-color: #4CAF50;border: none;color: white;padding: 10px 12px; text-align: center;' +
      'text-decoration: none; display: inline-block; font-size: 9px; margin: 2px 2px; cursor: pointer; border-radius: 10px;' +
      '-webkit-transition-duration: 0.4s; transition-duration: 0.4s; width:45px;height:10px;line-height: 0px;">Xem</button> </div>';

    marker = new L.marker([(temp.lat == "" || temp.lat == null) ? "" : isNaN(temp.lat) ? '' : parseFloat(temp.lat), (temp.long == "" || temp.long == null) ? "" : isNaN(temp.long) ? '' : parseFloat(temp.long)])
      .bindPopup(template)
      .addTo(this.map)
      .on("popupopen", () => {
        _this.grdCam.first.nativeElement
          .querySelector(".button1_" + data)
          .addEventListener("click", e => {
            _this.showPopup(temp);

          });
      });

    marker.setIcon(mauIcon);
    marker._id = data;
    marker._data = temp;
    this.markerGroupCam.push(marker);
    this.map.addLayer(marker);
    this.map.panTo(new L.LatLng(temp.lat, temp.long));

  }
  showPopup(e) {
    console.log(e);
    let tam = {
      title: 'camera',
      data: e,
      // prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'world'
    }
    this.openDialog(MapComponent, tam);
  }
  checkIsPlayer(item: any) {
    let arrTam: any = [];
    if (item.length > 0) {
      for (let i = 0; i < item.length; ++i) {
        let tam = item[i].output.hls.enable == 0 ? '' : item[i].output.hls.config.codec;
        if (tam == 'H264') {
          arrTam.push(item[i]);
        }
      }

    }
    return arrTam;
  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
    });
  }
  changeMode() {
    let app = this;
    switch (this.opts) {
      case 'option1':
        this.selectedOption = true;
        if (this.markerGroupCam.length > 0)
          this.markerGroupCam.forEach(function (marker) {
            app.map.removeLayer(marker)
          })
        break;
      case 'option2':
        this.selectedOption = false;
        if (this.markerGroup.length > 0)
          this.markerGroup.forEach(function (marker) {
            app.map.removeLayer(marker)
          })
        break;
      default:
        this.selectedOption = true;
    }
  }

  clearMarker(id) {
    // console.log(this.markerGroup)
    var app = this;
    var new_markers = []
    this.markerGroup.forEach(function (marker) {
      if (marker._id == id)
        app.map.removeLayer(marker)
      else
        new_markers.push(marker)
    })
    this.markerGroup = new_markers;
  }
  clear_Marker(id) {
    // console.log(this.markerGroup)
    var app = this;
    var new_markers = []
    this.markerGroupCam.forEach(function (marker) {
      if (marker._id == id)
        app.map.removeLayer(marker)
      else
        new_markers.push(marker)
    })
    this.markerGroupCam = new_markers;
  }
  getNestedChildren(arr, parent) {
    var out = []
    for (var i in arr) {
      if (arr[i].parentCode == parent) {
        var items = this.getNestedChildren(arr, arr[i].orgId);
        if (items.length) {
          arr[i].items = items;
          this.orgParent.push({ name: arr[i].orgId, selected: "ClrSelectedState.UNSELECTED" });
        }
        if (arr[i].items)
          out.push({
            name: arr[i].orgId, //orgDescription: arr[i].orgDescription, parentCode: arr[i].parentCode,
            selected: "ClrSelectedState.UNSELECTED",// status: arr[i].status, lat: arr[i].lat, lng: arr[i].lng, address: arr[i].address,
            files: arr[i].items
          });
        else {
          out.push({
            name: arr[i].orgId, //orgDescription: arr[i].orgDescription, parentCode: arr[i].parentCode,
            selected: "ClrSelectedState.UNSELECTED",
          });
        }
      }
    }

    return out;
  }
  getNestedChildrenCamera(arr, parent) {
    var out = []
    for (var i in arr) {
      if (arr[i].parentCode == parent) {
        var items = this.getNestedChildren(arr, arr[i].orgId);
        if (items.length) {
          arr[i].items = items;
          this.orgParent.push({ name: arr[i].orgId, selected: "ClrSelectedState.UNSELECTED" });
        }
        if (arr[i].items)
          out.push({
            name: arr[i].orgId, //orgDescription: arr[i].orgDescription, parentCode: arr[i].parentCode,
            selected: "ClrSelectedState.UNSELECTED",// status: arr[i].status, lat: arr[i].lat, lng: arr[i].lng, address: arr[i].address,
            files: arr[i].items
          });
        else {
          out.push({
            name: arr[i].orgId, //orgDescription: arr[i].orgDescription, parentCode: arr[i].parentCode,
            selected: "ClrSelectedState.UNSELECTED",
          });
        }
      }
    }

    return out;
  }
  changeSelected(file, e): void {
    this.selected = [];

    if (e === 1) {
      this.selected.push(file.name);
      if (this.selected.length > 0)
        this.selected.forEach(d => {
          this.loadMarkerOrg(d);
        })
    }
    else if (e == 0) {
      // this.removeItemArray(this.selected, file.name);
      this.clearMarker(file.name);
      console.log(this.markerGroup);
    }
  }
  change_Selected(file, e): void {
    this.selected = [];
    if (e === 1) {
      this.selected.push(file.name);
      if (this.selected.length > 0)
        this.selected.forEach(d => {
          this.loadMarkerCamera(d);
        })
    }
    else if (e == 0) {
      // this.removeItemArray(this.selected, file.name);
      this.clear_Marker(file.name);
      //  console.log(this.markerGroup);
    }
  }
  selectNode(e) {
    // console.log(e.name)
  }
  removeItemArray(array: any, item) {
    const index = array.indexOf(item);
    if (index > -1) { // only splice array when item is found
      array.splice(index, 1); // 2nd parameter means remove one item only

    }
  }
  async GetAllCameras() {
    this.camParent = [];
    let temp;
    // if()
    try {
      const res = await this.api.getAll_Cameras();
      //  console.log(res.data);
      if (res.code == 1) {
        this.cameraList = res.data
        if (!this.globalApp.isApp)
          temp = this.checkIsPlayer(res.data);
        else {
          temp = this.cameraList;
        }
        console.log('temp', temp);
        // const camtest: any = [];
        if (temp.length > 0) {
          const organizationIds = [...new Set(temp.map((c: any) => c.organizationIds).flat())];
          organizationIds.forEach(d => {
            // this.getOrg(d).then(org => {
            const camerasInOrg = temp.filter((c: any) => c.organizationIds.includes(d));
            const camtest: any = [];
            setTimeout(() => {
              camerasInOrg.forEach(d => {
                camtest.push({ name: d.cameraId, selected: 'ClrSelectedState.UNSELECTED' });
              })
            }, 300);

            //console.log('org:', camerasInOrg);
            this.camParent.push({
              name: d,
              files: camtest,
              selected: 'ClrSelectedState.UNSELECTED'
            });
          });
          // })
        }
        console.log('cam', this.camParent);
      }
    } catch (e) {
      this.ser.showError(e);

    }
  }
  async getOrg(orgId) {
    let tam: any;
    const res = await this.api.getOrganizationsId(orgId);
    if (res.code === 1) {
      tam = res.data;
    }
    // await this.api.httpCall(url, {}, {}, "get").then((res) => {
    //   let result = <any>res;
    //   tam = result.data;
    // });
    return tam;
  }
  async GetGroupCameraName() {
    if (this.chkVaitroQuyen('camgroup_getall')) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        this.groupCamera = res.data
      }
      console.log(this.groupCamera)
    }
  }
  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find(x => x.permissionId === q);
    if (str)
      return true;
    else
      return false;
  }
  conDeSelect(file: any, e) {
    try {

      console.log('test :', e);
    } catch (e) {
      console.log(e.message)
    }
  }
  isMode(m: any) {
    // console.log(m)
    if (m === 'hls') {
      if (this.modeHLS === 'H264')
        return true;
      else
        return false;
    } else if (m === 'mjpeg')
      return false;
    else if (m === 'rtsp')
      return false;
  }

  addItem(item, index, model) {
    // let optionsCam = this.chonLuong(item, index, model);
    //  console.log(optionsCam);
    // if (optionsCam.infor == '') {
    // if (this.isNewItem(item) === true) {
    if (this.playerConfig[index] === '') {
      // this.playerConfig[index] = this.inputConfigCamera(item, optionsCam, index);
      // this.ser.transferData('playersStatus', this.dataPlayer);
    } else
      this.ser.showInfo("Layout đã có camera !");
    // } else {
    //   this.ser.showInfo("Camera đã được thêm vào dashboard");
    // }
    // } else {
    //   this.playerConfig[index] = this.inputConfigCamera(item, optionsCam, index);
    //   this.ser.showInfo(optionsCam.infor);
    // }
  }
  isNewItem(newItem): boolean {
    let isNew = true;
    this.playerConfig.forEach((item: any) => {
      if (isNew == true && item.videoID == newItem.cameraId) {
        isNew = false;
      }
    });
    return isNew;
  }

  GridData(datashare: share_layoutConfigCam) {
    this.playerConfig = [];
    return new Promise((resolve, reject) => {
      try {
        this.options.maxCols = datashare.cols;
        this.options.maxRows = datashare.rows;
        this.dashboard = Array.from(datashare.dashboard);
        // console.log(this.dashboard)
        // for (let i = 0; i < this.dashboard.length; i++) {
        //   if (!('id' in this.dashboard[i]))
        //     this.dashboard[i].id = i;
        // }
        // this.playerConfig = Array(datashare.dashboard.length).fill('');
        // this.model = Array(this.dashboard.length).fill('');
        // this.dataPlayer = Array(this.dashboard.length).fill('');
        // this.option = Array(this.dashboard.length).fill('');
        // this.modeHLS = Array(this.dashboard.length).fill('');
        // this.luong = Array(this.dashboard.length).fill('');
        // this.opt = Array(this.dashboard.length).fill('');
        // this.statusLuong = Array(this.dashboard.length).fill('');
        // }
        this.changedOptions();
        // if (this.chkItemArrEmpty(datashare.playerConfig)) {
        // setTimeout(() => {
        //     console.log(datashare.playerConfig);
        // for (let j = 0; j < datashare.playerConfig.length; j++) {
        //   this.getCameraById(datashare.playerConfig[j].videoID).then(data => {
        //     this.luong[j] = data.subChannel ? true : false;
        //     this.statusLuong[j] = this.luong[j] == true ? 'phu' : 'chinh';
        //     //   console.log('value', data);
        //     this.dataPlayer[j] = data;
        //     let resultCheck = this.checkLiveLink(data);
        //     this.option[j] = resultCheck;
        //     this.statusModel[j] = resultCheck;
        //     if (resultCheck == 'hls')
        //       this.modeHLS[j] = this.checkMode('hls', data);
        //     else
        //       this.modeHLS[j] = resultCheck;
        //     // console.log(this.modeHLS);
        //     this.addItemAll(data, this.option[j], j);
        //     this.ccid.listOfCurrentCCID.push(data.cameraId);
        //   })
        //   this.ccid.listOfCurrentCCID.push(datashare.playerConfig[j].videoID);
        //   setTimeout(() => {
        //     this.refreshBtnResize(datashare.playerConfig[j].videoID);
        //   }, 500);
        // }
        resolve(true);
      } catch (error) {
        console.log(error);
        reject(false);
        // resolve(true);
      }
      //   console.log(this.playerConfig, datashare.playerConfig);
    })
  }
  changedOptions() {
    if (this.options.api) {
      this.options.api.optionsChanged();
    }
  }

}
