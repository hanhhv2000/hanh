import { Component, ElementRef, Inject, OnInit, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { ClrForm } from '@clr/angular';
import { ClrDialogService, CLR_DIALOG_DATA, ClrDialogRef } from 'clr-dialog';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';


function customValidator(ip: string): ValidatorFn {
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    if (control.parent.get(ip).value !== '') {
      const regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
      if (regex.test(control.parent.get(ip).value)) {
        return null;
      }
    } else return null;

    return { ipError: true };
  };
  // }
}
function customdomainValidator(domain: string): ValidatorFn {
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    if (control.parent.get(domain).value !== '') {
      const regex = /^(?!.* .*)(?:[a-z0-9]{0,61}[a-z0-9]\.)+[a-z0-9]{0,61}[a-z0-9]$/;
      if (regex.test(control.value)) {
        return null;
      }
    }
    else return null;
    // if (control.value == null)
    //   return null
    return { domainError: true };
  };
}
@Component({
  selector: 'app-capnhat-server',
  templateUrl: './capnhat-server.component.html',
  styleUrls: ['./capnhat-server.component.css']
})
export class CapnhatServerComponent implements OnInit {
  @ViewChild(ClrForm) frm: ClrForm;
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  content: any;
  title = '';
  shapeTitle: string
  btn_title: string;
  shape: string;
  status: string;
  selected: any = [];
  selectedDonvi: any = [];
  quyen: string;
  TheResult: any = [];
  selectedGroup: any;
  donviSelected: boolean = false;
  signUpForm: FormGroup;
  orgList: any = []
  orgSelected: any = [];
  serverList: any = [];
  options: string;
  focusSelectGroup: boolean;
  modal: boolean = true;
  public is_edit: boolean = true;
  portList: any = [];
  hlsList: any = [];
  videoList: any = [];
  mjpegList: any = [];
  wsList: any = [];
  domainPort: any = [];


  constructor(private fb: FormBuilder, @Inject(CLR_DIALOG_DATA) public data,
    private ser: ShareDataService, private api: ApiService, private elementRef: ElementRef,
    private renderer: Renderer2,
    // private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatServerComponent>) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      ma: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20)
      ]],
      Ten: ['', [
        Validators.required,
        // Validators.minLength(3),
        Validators.maxLength(45)
      ]],
      Mota: ['', [
        // Validators.required,
        // Validators.minLength(4),
        Validators.maxLength(45),
        // passwordMatchValidator('password')
      ]],
      domain: ['', [
        Validators.required,
        // Validators.minLength(4),
        // Validators.maxLength(100),
        customdomainValidator('domain'),
        // passwordMatchValidator('password')
      ]],
      IP: ['', [
        Validators.required,
        // Validators.minLength(4),
        // Validators.maxLength(20),
        customValidator('IP'),
        // passwordMatchValidator('password')
      ]],
      port: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
      ]],
      portHls: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portVideo: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portMjpeg: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portWs: ['', [
        Validators.required,
        Validators.min(10),
        Validators.max(65535),
        // passwordMatchValidator('password')
      ]],
      portPtz: ['', [
        Validators.min(10),
        Validators.max(65535),]],
      http: ['', []],
    });
    this.signUpForm.setValidators(this.compPort());
  }

  ngOnInit(): void {
    this.GetInfo();
    // this.refresh_Org();
  }
  getCurrentOrg(curOrg: any) {
    let tam = [];
    if (curOrg.length > 0) {
      curOrg.forEach(d => {
        tam.push(d.orgId);
      });
    }
    if (tam.length > 0) {
      this.content.orgList.forEach(x => {
        if (tam.includes(x.orgId)) {
          this.selected.push(x);
        }
      })
    }
    else
      this.selected = [];
    //  console.log(this.selected, tam)
  }
  GetInfo() {
    this.serverList = this.content.serverList;
    this.groupServer(this.serverList);
    this.orgList = this.content.orgList;
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = '';
      this.options = 'http://';
      this.signUpForm.controls.ma.setValue('');
      this.signUpForm.controls.Ten.setValue('');
      this.signUpForm.controls.Mota.setValue('');
      this.signUpForm.controls.domain.setValue('');
      this.signUpForm.controls.IP.setValue('');
      this.signUpForm.controls.port.setValue('');
      this.signUpForm.controls.portHls.setValue('');
      this.signUpForm.controls.portVideo.setValue('');
      this.signUpForm.controls.portMjpeg.setValue('');
      this.signUpForm.controls.portWs.setValue('');
      this.signUpForm.controls.portPtz.setValue('');

    } else {
      this.donviSelected = false;
      this.donviSelected = this.content.currentOrg.length > 0 ? true : false;
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.signUpForm.get('ma').disable();
      this.signUpForm.controls.ma.setValue(this.content.data.serverId);
      this.getCurrentOrg(this.content.currentOrg);
      let tam = this.content.data.domain.substr(this.content.data.domain.search('//') + 2);
      this.options = this.content.data.domain.substr(0, this.content.data.domain.search('//') + 2);
      this.signUpForm.controls.Ten.setValue(this.content.data.serverName);
      this.signUpForm.controls.Mota.setValue(this.content.data.serverDescription);
      this.signUpForm.controls.http.setValue(this.options);
      this.signUpForm.controls.domain.setValue(tam);
      this.signUpForm.controls.IP.setValue(this.content.data.ipAddress);
      this.signUpForm.controls.port.patchValue(this.content.data.port);
      this.signUpForm.controls.portHls.patchValue(this.content.data.hlsPublicPort);
      this.signUpForm.controls.portVideo.patchValue(this.content.data.videoPublicPort);
      this.signUpForm.controls.portMjpeg.patchValue(this.content.data.mjpegPublicPort);
      this.signUpForm.controls.portWs.patchValue(this.content.data.wsStreamPublicPort);
      this.signUpForm.controls.portPtz.patchValue(this.content.data.wsPtzPublicPort);

    }
    // this.getColorClass();
    // console.log(this.content);
  }
  groupServer(s) {
    if (s.length > 0) {
      for (let i = 0; i < s.length; i++) {
        this.hlsList.push(s[i].hlsPublicPort);
        this.mjpegList.push(s[i].mjpegPublicPort);
        this.videoList.push(s[i].videoPublicPort);
        this.wsList.push(s[i].wsStreamPublicPort);
        this.portList.push(s[i].port);
        this.domainPort.push({ domain: s[i].domain, port: s[i].port });
      }
    }
  }
  selectedFormGroup() {

  }
  async setData() {
    let res: any;
    if (!this.ser.checkIfAllControlsAreValid(this.signUpForm)) {
      this.ser.showInfo("Vui lòng kiểm tra dữ liệu đã nhập !");
      this.modal = true;
      this.frm.markAsTouched();
      if (this.signUpForm.invalid) return;
    } else {
      let serverId = this.signUpForm.controls.ma.value.toString().replaceAll(' ', '');
      let serverName = this.signUpForm.controls.Ten.value.toString().trimEnd().trimStart();
      let serverDescription = this.signUpForm.controls.Mota.value.toString().trimEnd().trimStart();
      let ipAddress = this.signUpForm.controls.IP.value.toString().replaceAll(' ', '');
      let domain = this.signUpForm.controls.http.value + this.signUpForm.controls.domain.value.toString().replaceAll(' ', '');
      let port = this.signUpForm.controls.port.value.toString().replaceAll(' ', '');
      let hlsPublicPort = this.signUpForm.controls.portHls.value.toString().replaceAll(' ', '');
      let videoPublicPort = this.signUpForm.controls.portVideo.value.toString().replaceAll(' ', '');
      let mjpegPublicPort = this.signUpForm.controls.portMjpeg.value.toString().replaceAll(' ', '');
      let wsStreamPublicPort = this.signUpForm.controls.portWs.value.toString().replaceAll(' ', '');
      let wsPtzPublicPort = this.signUpForm.controls.portPtz.value !== null ? this.signUpForm.controls.portPtz.value.toString() : '';
      let orgIds = this.getOrg(this.selected);
      try {
        if (this.title == 'Thêm mới server') {
          res = await this.api.createServers(serverId, serverName, serverDescription, ipAddress, domain
            , port, hlsPublicPort, videoPublicPort, mjpegPublicPort, wsStreamPublicPort, wsPtzPublicPort, orgIds);
          // console.log(res)
          if (res.code === 1) {
            this.ser.showSuccess('Thêm mới thành công!');
            this.dialogRef.close({ data: true });
          } else {
            let msgElement = res?.msg ? res.msg : 'Thêm mới không thành công!';
            this.ser.showWarn(msgElement);
            this.modal = true;
          }
        } else {
          res = await this.api.updateServers(serverId, serverName, serverDescription, ipAddress, domain
            , port, hlsPublicPort, videoPublicPort, mjpegPublicPort, wsStreamPublicPort, wsPtzPublicPort, orgIds);
          console.log(res)
          if (res.code === 1) {
            this.ser.showSuccess('Cập nhật thành công!');
            this.dialogRef.close({ data: true });
          } else {
            this.ser.showWarn('Cập nhật không thành công!');
            this.modal = true;
          }
        }
      }
      catch (er) {
        this.ser.showError('Lỗi: ' + er);
        this.TheResult.push('false');
        this.modal = true;
      }
    }
  }
  getOrg(org: any) {
    let orgId: any = [];
    if (org.length > 0) {
      org.forEach(d => {
        orgId.push(d.orgId);
      });
    }
    return orgId;
  }
  selectionChanged(e) {
    // console.log(e);
    this.orgSelected = [];
    this.donviSelected = false;
    e.forEach(el => {
      this.orgSelected.push({
        orgId: el.orgId,
        orgDescription: el.orgDescription,
        parentCode: el.parentCode,
      })
    });
    this.donviSelected = this.orgSelected.length > 0 ? true : false;
    console.log(this.donviSelected)
    // this.len = this.orgSelected.length;
  }
  public compPort(): ValidatorFn {

    return (group: FormGroup): ValidationErrors => {
      let arrPort: any = [];
      const port = group.controls['port'];
      if (port.value)
        arrPort.push({ 'port': port.value });
      const hls = group.controls['portHls'];
      if (hls.value)
        arrPort.push({ 'hls': hls.value });
      const video = group.controls['portVideo'];
      if (video.value)
        arrPort.push({ 'video': video.value });
      const mjpeg = group.controls['portMjpeg'];
      if (mjpeg.value)
        arrPort.push({ 'mjpeg': mjpeg.value });
      const ws = group.controls['portWs'];
      if (ws.value)
        arrPort.push({ 'ws': ws.value });
      const ptz = group.controls['portPtz'];
      if (ptz.value)
        arrPort.push({ 'ptz': ptz.value });


      if (arrPort.length > 0) {
        // console.log(arrPort)
        if (port.value) {
          let tam: any = arrPort;
          delete tam['port']
          if (tam.some((item) => item?.hls == port.value || item?.video == port.value || item?.mjpeg == port.value || item?.ws == port.value || item?.ptz == port.value))
            port.setErrors({ port: true });
          else {
            if (port.value > 10 && port.value < 65535)
              port.setErrors(null);
          }
        }
        if (hls.value) {
          let tam: any = arrPort;
          delete tam['hls']
          if (tam.some((item) => item?.port === hls.value || item?.mjpeg == hls.value || item?.ws == hls.value || item?.ptz == hls.value))
            hls.setErrors({ hlsport: true });
          else {
            if (hls.value > 10 && hls.value < 65535)
              hls.setErrors(null);
          }
        }
        if (video.value) {
          let tam: any = arrPort;
          delete tam['video']
          if (tam.some((item) => item?.port === video.value || item?.mjpeg == video.value || item?.ws == video.value || item?.ptz == video.value))
            video.setErrors({ videoport: true });
          else
            video.setErrors(null);
        }
        if (mjpeg.value) {
          let tam: any = arrPort;
          delete tam['mjpeg']
          if (tam.some((item) => item?.port === mjpeg.value || item?.hls == mjpeg.value || item?.video == mjpeg.value || item?.ws == mjpeg.value || item?.ptz == mjpeg.value))
            mjpeg.setErrors({ mjpegport: true });
          else
            mjpeg.setErrors(null);
        }
        if (ws.value) {
          let tam: any = arrPort;
          delete tam['ws']
          if (tam.some((item) => item?.port === ws.value || item?.hls == ws.value || item?.video == ws.value || item?.mjpeg == ws.value || item?.ptz == ws.value))
            ws.setErrors({ wsport: true });
          else
            ws.setErrors(null);
        }
        if (ptz.value) {
          let tam: any = arrPort;
          delete tam['ptz']
          if (tam.some((item) => item?.port === ptz.value || item?.hls == ptz.value || item?.video == ptz.value || item?.mjpeg == ptz.value || item?.ws == ptz.value))
            ptz.setErrors({ ptzport: true });
          else
            ptz.setErrors(null);
        }

        return;
      } else
        group.setErrors(null);
      // if (hls.value !== '' || video.value !== '' || ws.value !== '' || port.value !== '' || mjpeg.value !== '' || video.value !== '') {
      // if (ptz.value == hls.value || ptz.value == video.value || ptz.value == port.value || ptz.value == mjpeg.value || ws.value == ptz.value) {
      //   ptz.setErrors({ ptzport: true });
      // }  else{
      //     if (ptz.value > 10 && ptz.value < 65535)
      //   ptz.setErrors(null);
      // }

      // if (ws.value == hls.value || ws.value == video.value || ws.value == port.value || ws.value == mjpeg.value || ws.value == ptz.value) {
      //   ws.setErrors({ wsport: true });
      //   } else
      //   {
      //     if (ws.value > 10 && ws.value < 65535)
      //       ws.setErrors(null);
      //   }

      // if (mjpeg.value == hls.value || mjpeg.value == video.value || mjpeg.value == port.value || mjpeg.value == ws.value || mjpeg.value == ptz.value) {
      //   mjpeg.setErrors({ mjpegport: true });
      // } else 
      // {
      //   if (mjpeg.value > 10 && mjpeg.value < 65535)
      //     mjpeg.setErrors(null);
      // }
      // if (video.value == mjpeg.value || video.value == port.value || video.value == ws.value || video.value == ptz.value) {
      //   video.setErrors({ videoport: true });
      // } else
      // {
      //   if (video.value > 10 && video.value < 65535)
      //     video.setErrors(null);
      // }
      // if (hls.value == mjpeg.value || hls.value == ws.value || hls.value == ptz.value || hls.value == port.value) {
      //   hls.setErrors({ hlsport: true });
      // } else 
      // {
      //   if (hls.value > 10 && hls.value < 65535)
      //     hls.setErrors(null);
      // }
      // if (port.value == hls.value || port.value == video.value || ws.value == port.value || port.value == mjpeg.value || port.value == ptz.value) {
      //   port.setErrors({ port: true });
      // } else
      // {
      //   if (hls.value > 10 && hls.value < 65535)
      //     hls.setErrors(null);
      // }
      // group.setErrors(null);
      // } else
      //   

      // }

      // if (this.content.data.length === 0) {
      //   if (this.domainPort.some(x => (x.domain == http.value + domain.value && x.port == port.value.toString())))
      //     port.setErrors({ port: true });
      //   else
      //     port.setErrors(null);
      //   if (this.hlsList.some((item) => item == hls.value.toString()))
      //     hls.setErrors({ hlsport: true });
      //   else
      //     hls.setErrors(null);
      //   if (this.videoList.some((item) => item == video.value.toString()))
      //     video.setErrors({ videoport: true });
      //   else
      //     video.setErrors(null);
      //   if (this.mjpegList.some((item) => item == mjpeg.value.toString()))
      //     mjpeg.setErrors({ mjpegport: true });
      //   else
      //     mjpeg.setErrors(null);
      //   if (this.wsList.some((item) => item == ws.value.toString()))
      //     ws.setErrors({ wsport: true });
      //   else {
      //     ws.setErrors(null);
      //   }
      // return;
      // } else
      //   group.setErrors(null);
    }
  }
  ngAfterViewInit() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
    const clrVerticalNav1 = this.verticalNavChildren1.first.nativeElement;
    const clrVerticalFilter1 = clrVerticalNav1.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter1.length; i++) {
      const clrFilter1 = clrVerticalFilter1[i].getElementsByTagName('button')[0];
      clrFilter1.addEventListener('click', this.on_click.bind(this))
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
