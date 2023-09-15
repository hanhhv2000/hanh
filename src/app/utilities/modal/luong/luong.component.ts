import { Component, OnInit, Inject } from '@angular/core';
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from 'clr-dialog';
import { ChitietComponent } from './chitiet/chitiet.component';
import { ApiService } from 'src/app/services/api.service';
import { CameraTreeListComponent } from '../../camera-tree-list/camera-tree-list.component';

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
  constructor(@Inject(CLR_DIALOG_DATA) public data,
    public dialogRef: ClrDialogRef<LuongComponent>,
    private _clrDialogService: ClrDialogService,
    private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    this.shapeTitle = this.content.shapeTitle;
    this.shape = this.content.shape;
    this.getMeta();
    setTimeout(() => {
      this.selectedCamera(this.content.data);
    }, 200);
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


    });
  }
  submit() {
    if (this.streamCamera.length > 0) {
      this.modal = false;
      this.dialogRef.close({ data: this.streamCamera })
    }
  }
  selectedCamera(d: any) {
    console.log('select', d)
    d.input.forEach(i => {
      this.streamCamera.push(i);
    })
    let chk: boolean = false;
    this.streamCamera.forEach((x, i) => {
      x.service.forEach((y, idx) => {
        if (y.selected == true) {
          chk = true;
          this.singleSelectedIN = this.streamCamera[i];
          this.singleSelected = this.streamCamera[i].service[idx];
          return;
        }
      })
      if (!chk)
        this.streamCamera[0].service[0].selected = true;
      this.singleSelectedIN = this.streamCamera[0];
      this.singleSelected = this.streamCamera[0].service[0];
    })
    // console.log('selected', this.singleSelectedIN, this.singleSelected)
    // this.streamCamera = this.showOutputNum(this.streamCamera);
    // this.singleSelectedIN = this.streamCamera[0];
    // this.singleSelected = this.streamCamera[0].service[0];
    this.loading = false;
  }
  selectionChanged(e: any) {
    this.streamCamera.forEach((t, idx) => {
      const tam = t.service.findIndex(d => d.outputID === e.outputID);
      if (tam > -1) {
        //   console.log(tam);
        this.convertSelectService(idx, tam);
      }
    })
    // console.log(this.streamCamera);
  }
  selectionChangedIN(e: any) {
    console.log(e)
    this.streamCamera.forEach((d, idx) => {
      if (d.profileID === e.profileID) {
        this.singleSelected = d.service[idx];
        d.service[idx].selected = true;
      }
      else {
        d.service.forEach(m => {
          m.selected = false;
        })
      }
    })
    console.log('stream', this.streamCamera);

  }
  convertSelectService(index, idx) {
    // this.streamCamera[index].forEach(t => {
    this.streamCamera[index].service.forEach((u, i) => {
      if (i === idx) {
        u.selected = true;
      }
      else
        u.selected = false;
    })
    // const tam = t.service.findIndex(d => d.outputID === e.outputID);
    // })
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
