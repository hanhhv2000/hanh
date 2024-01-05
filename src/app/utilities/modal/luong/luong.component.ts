import { Component, OnInit, Inject, ElementRef, QueryList, ViewChildren, Renderer2 } from '@angular/core';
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
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  loading: boolean = true;
  streamCamera: any = [];
  modal: boolean = true;
  shape: string;
  shapeTitle: string;
  status: boolean;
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
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private api: ApiService) {
    this.content = data.content;
  }

  ngOnInit(): void {
    this.shapeTitle = this.content.shapeTitle;
    this.shape = this.content.shape;
     setTimeout(() => {
      this.selectedCamera(this.content.data, this.content.status);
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
         else if (d.metaId === 'RecordingResolutions')
          this.RecordingResolutions.push(JSON.parse(d.metaValue));
        
      })
      //  console.log(tam);
      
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
      shape: 'check',
      shapeTitle: 'update',
      }
       this.openDialog(ChitietComponent, tam);
      }
  openDialog(t: any, s: any) {
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe(result => {
      const tam = result.data;
    });
  }
  submit() {
    if (this.streamCamera.length > 0) {
      this.modal = false;
      this.dialogRef.close({ data: this.streamCamera })
    }
  }
  selectedCamera(d: any, status: boolean) {
    // console.log('select', d)
    d.input.forEach(i => {
      this.streamCamera.push(i);
    })
    // console.log('select', this.streamCamera);
    // let objservice =[];
    // let chk: boolean = false;
    this.streamCamera.forEach((x, i) => {
      x.service.forEach((y, idx) => {
        if (y.selected == true) {
          this.singleSelectedIN = this.streamCamera[i];
          this.singleSelected = this.streamCamera[i].service[idx];

          return ;
        }
      })
    })
    // console.log('obj',objservice);
    this.loading = false;
  }
  selectionChanged(e: any) {
    // console.log('test', e)
    if (e !== undefined) {
      this.streamCamera.forEach((t, idx) => {
        const tam = t.service.findIndex(d => d.outputID === e.outputID);
        if (tam > -1) {
          this.convertSelectService(idx, tam);
        }
      })
    }
  }
  selectionChangedIN(e: any) {
    // console.log('tam', e)
    // let test: boolean = true;
    if (e !== undefined) {
      this.streamCamera.forEach((d, idx) => {
        if (d.profileID !== e.profileID) {
          this.singleSelected = e.service[0];
          e.service[0].selected = true;
        }
        // else {
        //   d.service.forEach(m => {
        //     m.selected = false;
        //   })
        // }
      })
    }
    // console.log('stream', this.streamCamera);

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
  sosanh2Mang(a, b): boolean {
    return JSON.stringify(a) === JSON.stringify(b);
  }
  ngAfterViewInit() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      const tam = bodyElement.getElementsByClassName('datagrid-filter clr-popover-content ng-star-inserted');
      if (tam.length > 0) {
        const Vertical = tam[0].getElementsByTagName('input')[0];
        Vertical.setAttribute("placeholder", "Lọc");
        Vertical.setAttribute("aria-label", "Lọc");
      }
    }, 30);
  }
  getParentNode(node) {
    return this.renderer.parentNode(node);
  }

  getBodyElement(element) {
    let currentElement = element;
    while (this.getParentNode(currentElement) && this.getParentNode(currentElement).nodeName != 'HTML') {
      currentElement = this.getParentNode(currentElement)
    }
    return currentElement
  }

}
