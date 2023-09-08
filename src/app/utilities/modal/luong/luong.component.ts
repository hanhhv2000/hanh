import { Component, OnInit, Inject } from '@angular/core';
import { CLR_DIALOG_DATA, ClrDialogService } from 'clr-dialog';
import { ChitietComponent } from './chitiet/chitiet.component';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-luong',
  templateUrl: './luong.component.html',
  styleUrls: ['./luong.component.css']
})
export class LuongComponent implements OnInit {
  loading: boolean = true;
  streamCamera: any = [];
  modal: boolean = true;
  shape: string;
  shapeTitle: string;
  content: any = [];
  serviceHLS: any = [];
  serviceFile: any = [];
  serviceRtsp: any = [];
  serviceWs: any = [];
  serviceRtmp: any = [];
  singleSelected: any = [];
  singleSelectedIN: any = []
  RecordingResolutions: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private _clrDialogService: ClrDialogService, private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {

    this.shapeTitle = this.content.shapeTitle;
    this.shape = this.content.shape;
    // setTimeout(() => {
    this.getMeta();
    //   }, 200);

    setTimeout(() => {
      this.selectedCamera(this.content.data);
    }, 100);

  }
  async getMeta() {
    try {
      const res = await this.api.getAllMeta();
      //  this.meta = res.data;
      let tam = [];
      let s: any = [];
      res.data.forEach(d => {
        if (d.metaId === 'VideoCodecs')
          tam.push(JSON.parse(d.metaValue))
        // else if (d.metaId === 'VideoOutputTypes')
        //   this.VideoOutputTypes.push(JSON.parse(d.metaValue))
        // else if (d.metaId === 'RecordingFPSs')
        //   this.RecordingFPSs.push(JSON.parse(d.metaValue))
        else if (d.metaId === 'RecordingResolutions')
          this.RecordingResolutions.push(JSON.parse(d.metaValue));
        // else if (d.metaId === 'MjpegResolutions')
        //   this.MjpegResolutions.push(JSON.parse(d.metaValue));
        // else if (d.metaId === 'RtspRestreamTypes')
        //   this.RtspRestreamTypes.push(JSON.parse(d.metaValue));
        // else if (d.metaId === 'VideoBrands') {
        //   s = JSON.parse(d.metaValue);
        // }
      })
      // const arr = s.map(object => object);
      // for (var i = 0; i < arr.length; i++) {
      //   this.bands.push({ value: arr[i].id, text: arr[i].value });
      // }
      console.log(tam);
      // for (let i = 0; i < tam[0].length; i++) {
      //   this.VideoCodecs.push({ id: i, value: tam[0][i] });
      //   // this.tamCodecOutPhu.push({ id: i + 1, value: tam[0][i] });
      // }
      // this.restreamHLS = this.VideoOutputTypes[0];
      // this.restreamFILE = this.VideoOutputTypes[0];
      // this.RestPhu = this.VideoOutputTypes[0];
      // this.codecOutWeb = this.VideoOutputTypes[0];

      // this.rateOutFile = this.RecordingFPSs[0];
      // this.sizeOutFile = this.RecordingResolutions[0];
      // this.sizeOutMjpeg = this.MjpegResolutions[0];
      // this.resOutRtsp = this.RtspRestreamTypes[0];
      // console.log(this.bands)

    }
    catch (err) {
      console.log(err);
    };

  }
  onEdit(item: any) {
    let tam = {
      title: 'Thông tin',
      data: item,
      // prCode: this.pCode,
      btn_title: 'Lưu',
      shape: 'inbox',
      shapeTitle: 'update',
      // stream: this.signUpForm.controls.rtsp.value.substring(0, 4)
    }
    //  setTimeout(() => {
    this.openDialog(ChitietComponent, tam);
    // }, 500);

  }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
      console.log('kqHls', tam);
      // switch (t) {
      //   case HlsComponent:
      //     if (s.title == 'Thêm mới')
      //       this.serviceHLS.push({
      //         index: this.serviceHLS.length, enable: 1,
      //         outputID: tam.outputID,
      //         outputNum: this.serviceHLS.length,
      //         codec: tam.config.codec,
      //         link: tam.link
      //       });
      //     else {
      //       this.serviceHLS.forEach(d => {
      //         if (d.outputID == s.data.outputID && d.outputNum == s.data.outputNum) {
      //           console.log(d);
      //           d.codec = tam.config.codec;
      //         }
      //         // }
      //       })
      //     }
      //     break;
      //   case FileComponent:
      //     // console.log('kqFile', tam)
      //     if (s.title == 'Thêm mới')
      //       this.serviceFile.push({
      //         index: this.serviceFile.length,
      //         enable: 1,
      //         outputID: tam.outputID,
      //         outputNum: tam.outputNum,
      //         codec: tam.config.codec,
      //         interval: tam.config.interval,           // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
      //         rate: this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
      //         size: this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
      //         type: tam.config.type,
      //         //  link: tam.link
      //       });
      //     else {
      //       this.serviceFile.forEach(d => {
      //         // if()
      //         if (d.index == s.data.index) {
      //           setTimeout(() => {
      //             d.codec = tam.config.codec;
      //             d.interval = tam.config.interval;          // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
      //             d.rate = this.rateOutFile.find(y => y.id == tam.config.rate).value,// tam.config.rate,             // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
      //               d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value,// tam.config.size,
      //               d.type = tam.config.type;
      //           }, 300);
      //         }
      //       })
      //     }
      //     break;
      //   case RtspComponent:
      //     //  console.log('kqRtsp', tam);
      //     // tam.forEach(d => {
      //     if (s.title == 'Thêm mới')
      //       this.serviceRtsp.push({
      //         enable: 1,
      //         index: this.serviceRtsp.length,
      //         outputID: tam.outputID,
      //         outputNum: tam.outputNum,
      //         size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size,
      //         codec: tam.config.codec
      //       });
      //     else {
      //       this.serviceRtsp.forEach(d => {
      //         if (d.index == s.data.index) {
      //           d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size;
      //             d.codec = tam.config.codec
      //         }
      //       })
      //     }
      //     break;
      //   case WsComponent:
      //     if (s.title == 'Thêm mới')
      //       this.serviceWs.push({
      //         enable: 1,
      //         index: this.serviceWs.length,
      //         outputID: tam.outputID,
      //         outputNum: tam.outputNum,
      //         codec: tam.config.codec,
      //         size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size
      //       });
      //     else {
      //       this.serviceWs.forEach(d => {
      //         //   console.log(d, s.data.restream)
      //         if (d.index == s.data.index) {
      //           d.codec = tam.config.codec;
      //           d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value//tam.config.size;
      //         }
      //       })
      //     }
      //     break;
      //   case RtmpComponent:
      //     if (s.title == 'Thêm mới')
      //       this.serviceRtmp.push({
      //         enable: 1,
      //         index: this.serviceWs.length,
      //         outputID: tam.outputID,
      //         outputNum: tam.outputNum,
      //         codec: tam.config.codec,
      //         size: this.sizeOutFile.find(x => x.id == tam.config.size).value,//tam.config.size
      //       });
      //     else {
      //       this.serviceRtmp.forEach(d => {
      //         //   console.log(d, s.data.restream)
      //         if (d.index == s.data.index) {
      //           d.codec = tam.config.codec;
      //           d.size = this.sizeOutFile.find(x => x.id == tam.config.size).value//tam.config.size;
      //         }
      //       })
      //     }
      //     break;
      //   case XacnhanComponent:
      //     if (tam)
      //       switch (s.service) {
      //         case 'hls':
      //           let indexhls = s.data.index;
      //           if (indexhls > -1) { // only splice array when item is found
      //             this.serviceHLS.splice(indexhls, 1); // 2nd parameter means remove one item only
      //           }
      //           break;
      //         case 'file':
      //           let indexfile = s.data.index;
      //           if (indexfile > -1) { // only splice array when item is found
      //             this.serviceFile.splice(indexfile, 1); // 2nd parameter means remove one item only
      //           }
      //           break;
      //         case 'rtsp':
      //           let indexrtsp = s.data.index;
      //           if (indexrtsp > -1) { // only splice array when item is found
      //             this.serviceRtsp.splice(indexrtsp, 1); // 2nd parameter means remove one item only
      //           }
      //           break;
      //         case 'ws':
      //           let indexws = s.data.index;
      //           if (indexws > -1) { // only splice array when item is found
      //             this.serviceWs.splice(indexws, 1); // 2nd parameter means remove one item only
      //           }
      //           break;
      //         case 'ws':
      //           let indexrtmp = s.data.index;
      //           if (indexrtmp > -1) { // only splice array when item is found
      //             this.serviceRtmp.splice(indexrtmp, 1); // 2nd parameter means remove one item only
      //           }
      //           break;
      //       }
      //     break
      // }

    });
  }
  submit() {

  }
  selectedCamera(d: any) {
    // this.clearControls();

    d.input.forEach(i => {
      this.streamCamera.push(i);
    })
    this.streamCamera = this.showOutputNum(this.streamCamera);
    this.singleSelectedIN = this.streamCamera[0];
    // this.streamCamera.forEach(d=>{
    this.singleSelected = this.streamCamera[0].service[0];
    this.loading = false;
  }
  selectionChanged(e: any) {



  }
  selectionChangedIN(e: any) {
    const tam = this.streamCamera.findIndex(d => d.profileID === e.profileID);
    // setTimeout(() => {
    this.singleSelected = this.streamCamera[tam].service[0];
    // }, 100);

    console.log(tam);
    //console.log(e);
    // this.singleSelected = this.streamCamera[0].service[0];
  }
  showOutputNum(luongCam: any) {
    // let luongCam: any = streamCamera
    luongCam.forEach((d, index) => {
      const service = [];
      d.note.num = index + 1;
      d['service'] = service;
      d.output.forEach((o, idx) => {
        if (o.hls?.enable == 1) {
          d.service.push({ outputID: o.hls.outputID, dichvu: 'hls', codec: o.hls.config.codec, size: '', link: o.hls.link, locked: false })
        }
        if (o.file?.enable == 1)
          d.service.push({ outputID: o.file.outputID, dichvu: 'file', codec: '', size: o.file.config.size, link: '', locked: true });
        if (o.rtsp?.enable == 1)
          d.service.push({ outputID: o.rtsp.outputID, dichvu: 'rtsp', codec: o.rtsp.config.codec, size: o.rtsp.config.size, link: o.rtsp.link, locked: false });
        if (o.ws?.enable == 1)
          d.service.push({ outputID: o.ws.outputID, dichvu: 'ws', codec: o.ws.config.codec, size: o.ws.config.size, link: o.ws.link, locked: false });
        if (o.rtmp?.enable == 1)
          d.service.push({ outputID: o.rtmp.outputID, dichvu: 'rtmp', codec: o.rtmp.config.codec, size: o.rtmp.config.size, link: o.rtmp.link, locked: false });
      })

    })
    return luongCam;
  }


}
