import {
  Component,
  OnInit,
  Inject,
  ViewChild,
  ViewChildren,
  ElementRef,
  QueryList,
  Renderer2,
} from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { CLR_DIALOG_DATA, ClrDialogRef, ClrDialogService } from "clr-dialog";
import { CammeraChinhComponent } from "../camera/cammera-chinh/cammera-chinh.component";
import { CapnhatCameraComponent } from "../camera/capnhat-camera/capnhat-camera.component";
import { ApiService } from "src/app/services/api.service";
import { ShareDataService } from "src/app/pages/share-data.service";
import { ClrForm } from "@clr/angular";
import { AuthService } from "src/app/services/auth.service";
import { Capnhatcamera2Component } from "./capnhatcamera2/capnhatcamera2.component";
import { XacnhanComponent } from "src/app/utilities/modal/xacnhan/xacnhan.component";

const dichvu = ["hls", "file", "rtsp", "ws", "rtmp"];

function IPValidator(ip: string): ValidatorFn {
  return (control: FormControl) => {
    if (!control || !control.parent) {
      return null;
    }
    if (control.parent.get(ip).value !== "") {
      const regex =
        /(^\s*((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))\s*$)/;
      //  const regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
      if (regex.test(control.parent.get(ip).value)) {
        return null;
      }
    } else return null;

    return { ipError: true };
  };
  // }
}
@Component({
  selector: "app-camera2",
  templateUrl: "./camera2.component.html",
  styleUrls: ["./camera2.component.css"],
})
export class Camera2Component implements OnInit {
  @ViewChildren("clrVerticalNav", { read: ElementRef })
  verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren("clrVerticalNav1", { read: ElementRef })
  verticalNavChildren1!: QueryList<ElementRef>;
  @ViewChild(ClrForm, { static: false }) clrForm: ClrForm;
  modal: boolean = true;
  content: any;
  title = "";
  shapeTitle: string;
  btn_title: string;
  shape: string;
  status: string;
  signUpForm: FormGroup;
  orgList: any = [];
  selectedGroup: any = [];
  nhomCamera: any = [];
  GroupCamera: any = [];
  Server: any = [];
  maCamera: string;
  tenCamera: string;
  selectedServer: any;
  selectedCamGroup: any;
  selectedDonvi: any;
  quyen: string;
  options: string;
  meta: any = [];
  bands: any = [];
  OptionsType: any = [{ id: 0, value: "mp4" }];
  restreamHLS: any = [];
  restreamFILE: any = [];
  ptzDisable: boolean = false;
  fileDisable: boolean = false;
  hlsDisable: boolean = false;
  webDisable: boolean = false;
  rtspDisable: boolean = false;
  mjpegDisable: boolean = false;
  phuDisable: boolean = false;
  loading: boolean = false;
  streamCamera: any = [];
  inputStream: boolean = false;
  outputStream: boolean = false;
  streamUpdate: any = [];
  streamCom: any = [];
  luongInputUpdate: any = [];
  inputArr: any = [];
  coreVer: number;
  capnhatInfo: boolean = false;
  isInputCannotBeRemoved = false;


  constructor(
    private auth: AuthService,
    @Inject(CLR_DIALOG_DATA) public data,
    private fb: FormBuilder,
    private _clrDialogService: ClrDialogService,
    public dialogRef: ClrDialogRef<CapnhatCameraComponent>,
    private api: ApiService,
    private ser: ShareDataService,
    private elementRef: ElementRef,
    private renderer: Renderer2
  ) {
    this.content = data.content;
    this.signUpForm = this.fb.group({
      Ma: [
        "",
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(20),
        ],
      ],
      Ten: [
        "",
        [
          Validators.required,
          // Validators.minLength(3),
          Validators.maxLength(45),
        ],
      ],
      Nhom: [
        "",
        [
          Validators.required,
          // Validators.minLength(4),
          Validators.maxLength(45),
          // passwordMatchValidator('password')
        ],
      ],
      Server: [
        "",
        [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(45),
          // passwordMatchValidator('password')
        ],
      ],
      donVi: [
        "",
        [
          Validators.required,
          // Validators.minLength(4),
          Validators.maxLength(60),
          // passwordMatchValidator('password')
        ],
      ],
      kinhdo: ["", [Validators.min(-180), Validators.max(180)]],
      vido: ["", [Validators.min(-90), Validators.max(90)]],
      diachi: ["", [Validators.maxLength(200)]],
      nhan: ["", []],
      chungloai: ["", []],
      checkPtz: ["", []],
      addressPtz: ["", [Validators.maxLength(18), IPValidator("addressPtz")]],
      portPtz: ["", [Validators.min(10), Validators.max(65535)]],
      userPtz: ["", [Validators.maxLength(18)]],
      passPtz: ["", []],
    });
  }

  ngOnInit(): void {
    //Kiểm tra xem cam có it hon 1 input, neu true thi inputCannotBeRemoved = true
    let cameraInputs = this.content?.data?.input;
    if (cameraInputs && cameraInputs.length <= 1) {
      this.isInputCannotBeRemoved = true;
    }
    this.GetInfo();
    this.getMeta();
    this.GetAllGroupCameras();
  }

  GetInfo() {
    this.orgList = this.content.org;
    this.Server = this.content.server;
    
    if (this.content.data.length === 0) {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.quyen = "";
      this.options = "http://";
      this.clearControls();
    } else {
      this.title = this.content.title;
      this.shapeTitle = this.content.shapeTitle;
      this.btn_title = this.content.btn_title;
      this.shape = this.content.shape;
      this.signUpForm.get("Ma").disable();
      this.coreVer = this.content.core;
      this.selectedCamera(this.content.data);
      // console.log('olddata==', this.content.oldData)
    }
  }
  async GetAllGroupCameras() {
    this.data = [];
    if (this.chkVaitroQuyen("camgroup_getall")) {
      const res = await this.api.getAllCameraGroups();
      if (res.code == 1) {
        let tam: any = res.data;
        for (let i = 0; i < tam.length; i++) {
          let s = tam[i].cameraList;
          if (s.length > 0) {
            for (let j = 0; j < s.length; j++) {
              Object.assign(s[j], { idx: j + 1 });
            }
          }
          let r = {
            camGroupId: tam[i].camGroupId,
            camGroupName: tam[i].camGroupName,
          };
          this.nhomCamera.push(r);
        }
      }
    } else {
      this.ser.showWarn("Chưa được cấp quyền!");
      this.data = [];
    }
  }
  async getMeta() {
    try {
      const res = await this.api.getAllMeta();
      

      this.meta = res.data;
      let tam = [];
      let s: any = [];
      this.meta.forEach((d) => {
        if (d.metaId === "VideoCodecs") tam.push(JSON.parse(d.metaValue));
        else if (d.metaId === "VideoBrands") {
          s = JSON.parse(d.metaValue);
        }
      });
      const arr = s.map((object) => object);
      for (var i = 0; i < arr.length; i++) {
        this.bands.push({ value: arr[i].id, text: arr[i].value });
      }
    } catch (err) {
      console.log(err);
    }
  }
  selectedCamera(d: any) {
    
    console.log('cam ', d);

    this.clearControls();
    if (d.enabled_ptz == 1) {
      let config_ptz = JSON.parse(d.config_ptz);
      this.signUpForm.controls.checkPtz.setValue(true);
      this.ptzDisable = true;
      this.signUpForm.controls.addressPtz.setValue(config_ptz.params.address);
      this.signUpForm.controls.portPtz.setValue(config_ptz.params.port);
      this.signUpForm.controls.userPtz.setValue(config_ptz.params.user);
      this.signUpForm.controls.passPtz.setValue(config_ptz.params.pass);
    }
    this.signUpForm.controls.Ma.setValue(d.cameraId);
    this.signUpForm.controls.Ten.setValue(d.cameraDescription);
    this.signUpForm.controls.Nhom.setValue(d.camGroupId);
    this.signUpForm.controls.Server.setValue(d.serverId);
    this.signUpForm.controls.donVi.setValue(d.organizationIds[0]);
    this.signUpForm.controls.nhan.setValue(d.tag);
    this.signUpForm.controls.diachi.setValue(d.address);
    this.signUpForm.controls.kinhdo.setValue(d.long);
    this.signUpForm.controls.vido.setValue(d.lat);
    this.signUpForm.controls.chungloai.setValue(d.brand);
    d.input.forEach((i) => {
      this.streamCamera.push(i);
    });
    this.streamCamera = this.showOutputNum(this.streamCamera);
    this.luongInputUpdate = [...this.streamCamera];
    console.log('capnhat2 selectedCamera this.luongInputUpdate ', this.luongInputUpdate)
  }
  async submit() {

    let strPtz: any;
    let chkPtz = this.signUpForm.controls.checkPtz.value;
    let addressPtz = this.signUpForm.controls.addressPtz.value;
    let portPtz = this.signUpForm.controls.portPtz.value;
    let userPtz = this.signUpForm.controls.userPtz.value;
    let passPtz = this.signUpForm.controls.passPtz.value;
    if (chkPtz) {

      let config = {
        'method': 'connect',
        'params': {
          'address': addressPtz,
          'port': portPtz,
          'user': userPtz,
          'pass': passPtz
        }
      }
      strPtz = {
        'enable': 1,
        'config': JSON.stringify(config)
      }
    }

    let lngVal = this.signUpForm.controls.kinhdo.value;
    let latVal = this.signUpForm.controls.vido.value;
    let kinhdo = "";
    let vido = "";
    if (lngVal) {
      let lngStr = lngVal.toString();
      if (lngStr.length > 50) {
        kinhdo = lngStr.substring(0, 50);
      } else kinhdo = lngStr;
    }
    if (latVal) {
      let latStr = latVal.toString();
      if (latStr.length > 50) {
        vido = latStr.substring(0, 50);
      } else vido = latStr;
    }

    let body: any = {

      cameraID: this.signUpForm.controls.Ma.value,
      cameraDescription: this.signUpForm.controls.Ten.value,
      camGroupID: parseInt(this.signUpForm.controls.Nhom.value),
      serverID: this.signUpForm.controls.Server.value,
      orgID: [this.signUpForm.controls.donVi.value],
      tag:
        this.signUpForm.controls.nhan.value == undefined
          ? ""
          : this.signUpForm.controls.nhan.value,
      long: kinhdo,
      lat: vido,
      address: this.signUpForm.controls.diachi.value,
      ptz: strPtz
    };
    let res: any;
    this.streamUpdate = [];
    const controls = this.signUpForm.controls;
    this.clrForm.markAsTouched();
    if (this.signUpForm.invalid) {
      Object.keys(controls).forEach((controlName) =>
        controls[controlName].markAsTouched()
      );
      this.ser.showInfo("Kiểm tra dữ liệu nhập !");
      return false;
    } else {
      try {
        this.capnhatInfo = true;

        if (this.content.data.length === 0) {
          body.camBrand = this.signUpForm.controls.chungloai.value;
          if (this.luongInputUpdate.length > 0) {
            var _addJob = null;
            this.luongInputUpdate.forEach((d, idx) => {
              let tam = [];
              console.log('camera2 d',d);
              d.output.forEach((o, index) => {
                if (o.hls?.enable == 1) {
                  tam.push({
                    service: "hls",
                    config: {
                      codec: o.hls.config.codec,
                      outputNum: index + 1,
                      isAdaptiveHLS: o.hls.config.isAdaptiveHLS,
                    },
                  });
                }
                if (o.file?.enable == 1) {
                  tam.push({
                    service: "file",
                    config: {
                      codec: o.file.config.codec,
                      interval: o.file.config.interval, // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                      rate: o.file.config.rate, // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                      size: o.file.config.size,
                      type: o.file.config.type,
                      outputNum: index + 1,
                      isMotion: o.file.config.isMotion,
                    },
                  });
                  // if (o.file.config.isMotion == undefined)
                  //   delete tam['config'].isMotion;
                }
                if (o.timer?.enable == 1) {
                  // tam.push({
                  //   service: "timer",
                  //   config: {
                  //     codec: o.timer.config.codec,
                  //     interval: o.timer.config.interval, // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                  //     rate: o.timer.config.rate, // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                  //     size: o.timer.config.size,
                  //     type: o.timer.config.type,
                  //     outputNum: index + 1,
                  //     timeStartFile: o.timer.config.timeStartFile,
                  //     timeEndFile: o.timer.config.timeEndFile,
                  //   },
                  // });
                  console.log('addJob1');
                  _addJob = {
                    "id": 0,
                    "cameraId": this.signUpForm.controls.Ma.value + '_' + d.note.num + '_' + (index),
                    "value": JSON.stringify({config:{
                      codec: o.timer.config.codec,
                      interval: o.timer.config.interval, // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                      rate: o.timer.config.rate, // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                      size: o.timer.config.size,
                      type: o.timer.config.type,
                      outputNum: index + 1,
                      timeStartFile: o.timer.config.timeStartFile,
                      timeEndFile: o.timer.config.timeEndFile,
                    }}),
                    "status": "1"
                  };
                //   this.api.addJob({
                //     "id": 0,
                //     "cameraId": this.signUpForm.controls.Ma.value + '_' + d.note.num + '_' + (index),
                //     "value": JSON.stringify({config:{
                //       codec: o.timer.config.codec,
                //       interval: o.timer.config.interval, // số giây mỗi file, tạm thời chưa có tác dụng, mặc định 300
                //       rate: o.timer.config.rate, // số khung hình mỗi giây (fps): ['', '5', '10', '15', '20', '25', '30'], chuỗi rỗng là giống như luồng gốc. Postman: Get meta by id "RecordingFPSs"
                //       size: o.timer.config.size,
                //       type: o.timer.config.type,
                //       outputNum: index + 1,
                //       timeStartFile: o.timer.config.timeStartFile,
                //       timeEndFile: o.timer.config.timeEndFile,
                //     }}),
                //     "status": "1"
                //   });
                }
                if (o.rtsp?.enable == 1) {
                  tam.push({
                    service: "rtsp",
                    config: {
                      size: o.rtsp.config.size,
                      codec: o.rtsp.config.codec,
                      outputNum: index + 1,
                    },
                  });
                }
                if (o.ws?.enable == 1) {
                  tam.push({
                    service: "ws",
                    config: {
                      codec: o.ws.config.codec,
                      size: o.ws.config.size,
                      outputNum: index + 1,
                    },
                  });
                }
                if (o.rtmp?.enable == 1) {
                  tam.push({
                    service: "rtmp",
                    config: {
                      codec: o.rtmp.config.codec,
                      size: o.rtmp.config.size,
                      outputNum: index + 1,
                    },
                  });
                }
              });
              this.streamUpdate.push({
                codec: d.codec,
                note: d.note,
                rtsp: d.rtsp,
                output: tam,
              });
            });
            body.input = this.streamUpdate;
            console.log('body ',body);
            
            res = await this.api.create_Camera(body);
            if (res.code == 1) {
              this.ser.showSuccess("Tạo mới camera thành công!");
              if(_addJob !=null){
                await this.api.addJob(_addJob);
              }
              this.modal = false;
              this.dialogRef.close({ data: true });

              
            } else {
              this.ser.showWarn("Tạo mới camera không thành công! " + res.msg);
              this.modal = true;
            }
          } else {
            this.ser.showInfo("Chưa chọn luồng đầu vào!");
            // return false;
          }
          this.capnhatInfo = false;
        } else {
          var _addJob = null;
          body.brand = this.signUpForm.controls.chungloai.value;
          console.log('capnhat2 this.streamCamera', this.streamCamera);
          console.log('capnhat2 this.luongInputUpdate', this.luongInputUpdate);
          this.luongInputUpdate.forEach((d, index) => {
            let arrTam = [];
            console.log('capnhat2  d.output',  d.output);
            d.output.forEach((l, idx) => {
              console.log('capnhat2 l ', l);
              const key = Object.keys(l);
              arrTam.push(key[0]);
              switch (key[0]) {
                case "hls":
                  l.hls.outputNum = 1;
                  break;
                case "file":
                  l.file.outputNum = 1;
                  break;
                case "timer":
                  if(l.timer.enable == '1'){
                    if (l.timer.config.timeStartFile != null && l.timer.config.timeEndFile != null) {
                      _addJob = {
                          "id": 0,
                          "cameraId": this.signUpForm.controls.Ma.value + '_' + d.note.num + '_' + 1,
                          "value": JSON.stringify(l.timer),
                          "status": "1"
                        }
                    }
                    d.output.splice(idx,1);
                  }
                  break;
                case "rtsp":
                  l.rtsp.outputNum = 1;
                  break;
                case "rtmp":
                  l.rtmp.outputNum = 1;
                  break;
                case "ws":
                  l.ws.outputNum = 1;
                  break;
              }
            });
            const temp = {
              Note:
                d.note == undefined
                  ? JSON.stringify(index + 1)
                  : JSON.stringify(d.note),
              SourceCodec: d.codec,
              ProfileID: d.profileID,
              RTSP: d.rtsp,
              output: d.output,
            };
            this.streamUpdate.push(temp);
          });

          console.log(
            "-------------------------------------",
            this.streamUpdate
          );
          
          body.profileList = this.streamUpdate;
          console.log('body Update', body)
          let kq: boolean = this.checkChangeUpdate(this.content.oldData, body);
          res = await this.api.updateCameraV2(body);
          if (res.code == 1) {
            this.ser.showSuccess("Cập nhật camera thành công!");
            // if (_addJob != null) {
            //   this.api.deleteJob(this.signUpForm.controls.Ma.value).then(() => {
            //     this.api.addJob(_addJob);
            //   })
            // } else {
            //   this.api.deleteJob(this.signUpForm.controls.Ma.value);
            // }
            await this.api.deleteJob(this.signUpForm.controls.Ma.value);
            console.log('capnhat2 _addJob ', _addJob);
            if (_addJob != null) {
              await this.api.addJob(_addJob);
            }
            this.modal = false;
            this.dialogRef.close({ data: true });
            
          } else {
            this.ser.showWarn("Cập nhật camera không thành công!" + res.msg);
            this.modal = true;
          }
          this.capnhatInfo = false;
        }
      } catch (er) {
        console.log(er);
        this.capnhatInfo = false;
      }
    }
  }
  getFormatUpdate(arr, obj) {
    let tam = [];
    for (var i = 0; i < arr.length; i++) {
      for (let j = 0; j < obj.length; j++) {
        if (arr[i] == obj[j]) tam.push(arr[i]);
      }
    }
    return tam;
  }
  formatCameraUpdate(c: any) {
    const tam: any = [];
    if (c.output.length > 0) {
      c.output.forEach((d) => {
        switch (d.service) {
          case "hls":
            tam.push({
              hls: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: d.config.codec,
                },
              },
            });
            break;
          case "file":
            tam.push({
              file: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: d.config.codec,
                  interval: d.config.interval,
                  rate: d.config.rate,
                  size: d.config.size,
                  type: d.config.type,
                },
              },
            });
            break;
          case "timer":
            tam.push({
              timer: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: d.config.codec,
                  interval: d.config.interval,
                  rate: d.config.rate,
                  size: d.config.size,
                  type: d.config.type,
                  timeStartFile: d.config.timeStartFile,
                  timeEndFile: d.config.timeEndFile,
                },
              },
            });
            break;  
          case "rtsp":
            tam.push({
              rtsp: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  size: d.config.size,
                  codec: d.config.codec,
                },
              },
            });
            break;
          case "ws":
            tam.push({
              ws: {
                outputID: d.outputID,
                outputNum: d.config.outputNum,
                enable: 1,
                config: {
                  codec: "H264",
                  size: d.config.codec,
                },
              },
            });
            break;
        }
      });
    }
    return {
      Note: JSON.stringify(c.note),
      SourceCodec: c.code,
      RTSP: c.rtsp,
      ProfileID: c.profileID,
      output: [{}],
    };
  }
  onCapquyen() { }
  checkPtz() {
    if (this.signUpForm.controls.checkPtz.value == true) {
      this.ptzDisable = true;
    } else {
      this.ptzDisable = false;
      this.clearPtz();
    }
  }

  clearControls() {
    this.signUpForm.controls.Ma.setValue("");
    this.signUpForm.controls.Ten.setValue("");
    this.signUpForm.controls.Nhom.setValue("");
    this.signUpForm.controls.Server.setValue("");
    this.signUpForm.controls.donVi.setValue("");
    this.signUpForm.controls.nhan.setValue("");
    this.signUpForm.controls.kinhdo.setValue("");
    this.signUpForm.controls.vido.setValue("");
    this.signUpForm.controls.diachi.setValue("");
    this.signUpForm.controls.chungloai.setValue("");
  }

  clearPtz() {
    this.signUpForm.controls.addressPtz.setValue("");
    this.signUpForm.controls.portPtz.setValue("");
    this.signUpForm.controls.userPtz.setValue("");
    this.signUpForm.controls.passPtz.setValue("");
  }

  chkVaitroQuyen(q: string) {
    let str = this.auth.userRoles.find((x) => x.permissionId === q);
    if (str) return true;
    else return false;
  }
  onAdd() {
    if (this.chkVaitroQuyen("cam_create")) {
      let tua = "Thêm mới luồng";
      const tamData: any = [];
      let tam = {
        title: tua,
        data: tamData,
        // prCode: this.pCode,
        btn_title: "Lưu",
        shape: "check",
        shapeTitle: "plus-circle",
      };
      this.openDialog(Capnhatcamera2Component, tam);
    } else this.ser.showWarn("Chưa có quyền tạo mới!");
  }
  onAddBando() {
    if (this.chkVaitroQuyen("cam_create")) {
      let tua = this.title == "Thêm mới camera" ? "Thêm mới" : "Cập nhật";
      const tamData: any =
        this.title == "Thêm mới camera" ? [] : this.content.data;
      let tam = {
        title: tua,
        data: tamData,
        // prCode: this.pCode,
        btn_title: "Lưu",
        shape: "check",
        shapeTitle: "world",
        type: "map",
      };
      this.openDialog(CammeraChinhComponent, tam);
    } else this.ser.showWarn("Chưa có quyền tạo mới!");
  }
  onEdit(e) {
    if (this.chkVaitroQuyen("cam_update")) {
      let tam = {
        title: "Cập nhật luồng",
        data: e,
        btn_title: "Đồng ý",
        shape: "storage",
        shapeTitle: "wrench",
      };
      this.openDialog(Capnhatcamera2Component, tam);
    } else this.ser.showWarn("Chưa được cấp quyền cập nhật camera!");
    // });
  }
  onDelete(e) {
    if (this.chkVaitroQuyen("cam_delete")) {
      //let tam  = this.auth.userRoles;
      this.openDialog(XacnhanComponent, e);
    } else this.ser.showWarn("Không cấp quyền xóa camera: ");
  }
  openDialog(t: any, s: any) {
    if (s.type != null && s.type != "map") this.luongInputUpdate = [];
    const dialogRef = this._clrDialogService.open(t, { data: { content: s } });
    dialogRef.afterClosed().subscribe((result) => {
      const tam = result.data;
      console.log('camera2 ', tam);
      if (tam !== undefined) {
        switch (t) {
          case Capnhatcamera2Component:
            if (s.title == "Thêm mới luồng") {
              tam.input.forEach((d, idx) => {
                this.streamCamera.push(d);
              });
              if (this.streamCamera.length > 1) {
                this.isInputCannotBeRemoved = false;
              } else {
                this.isInputCannotBeRemoved = true;
              }
            } else {
              for (let i = 0; i < this.streamCamera.length; i++) {
                if (this.streamCamera[i].profileID == tam.input[0].profileID) {
                  this.streamCamera[i] = tam.input[0];
                }
              }
            }
            this.luongInputUpdate = [...this.streamCamera];
            console.log('luong--', this.luongInputUpdate, tam);
            break;
          case XacnhanComponent:
            if (tam) {
              this.luongInputUpdate = [...this.streamCamera];
              this.luongInputUpdate = this.deleteInputStream(s, this.luongInputUpdate);
              const idx = this.streamCamera.findIndex(
                (luong) => luong.note.num === s.note.num
              );
              if (idx > -1) this.streamCamera.splice(idx, 1);
              if (this.streamCamera.length > 1) {
                this.isInputCannotBeRemoved = false;
              } else {
                this.isInputCannotBeRemoved = true;
              }
            }
            console.log('capnhat2 openDialog this.luongInputUpdate', this.luongInputUpdate)

            break;
          case CammeraChinhComponent:
            let res =
              tam.address.residential == null
                ? ""
                : tam.address.residential + ", ";
            let duong =
              tam.address.road == null
                ? ""
                : this.convertDuong(tam.address.road) + ", ";
            let phuong =
              tam.address.suburb == null
                ? ""
                : this.convertPhuong(tam.address.suburb) + ", ";
            let quan =
              tam.address.city_district == null
                ? ""
                : this.convertQuan(tam.address.city_district) + ", ";
            let tp =
              tam.address.city == null
                ? ""
                : this.convertCity(tam.address.city);
            this.signUpForm.controls.vido.setValue(
              parseFloat(tam.lat).toFixed(6)
            );
            this.signUpForm.controls.kinhdo.setValue(
              parseFloat(tam.lon).toFixed(6)
            );
            this.signUpForm.controls.diachi.setValue(
              res + duong + phuong + quan + tp
            );
            break;
        }
        console.log('capnhat2 openDialog this.streamCamera', this.streamCamera)
        this.streamCamera.forEach((d, index) => {
          const service = [];
          d.note.num = index + 1;
          d["service"] = service;
          d.output.forEach((o, idx) => {
            if (o.hls?.enable == 1) {
              d.service.push({ numOut: idx + 1, dichvu: "hls" });
            }
            if (o.file?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: "file" });
            if (o.timer?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: "timer" });
            if (o.rtsp?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: "rtsp" });
            if (o.ws?.enable == 1)
              d.service.push({ numOut: idx + 1, dichvu: "ws" });
          });
        });
        console.log('capnhat2 openDialog this.luongInputUpdate', this.luongInputUpdate)

      }
    });
  }
  checkSevice(tam: any, str: string) {
    return tam.input[0].output.some((el) => el.service === str);
  }
  convertPhuong(p: string) {
    let position = p.search("Ward");
    if (position == 0) p = p.replace("Ward", "Phường");
    else {
      if (p.includes("Ward") || p.includes("ward")) {
        return "Phường " + p.substring(0, p.length - 4);
      }
    }
    return p;
  }
  convertQuan(q: string) {
    let position = q.search("District");
    if (position == 0) {
      if (q.includes("District") || q.includes("district")) {
        return q.replace("District", "Quận");
      }
    } else {
      return "Quận " + q.substring(0, q.length - 8);
    }
    return q;
  }
  convertDuong(d: string) {
    if (d.includes("Street")) {
      return "Đường " + d.substring(0, d.length - 6);
    } else if (d.includes("Road"))
      return "Đường " + d.substring(0, d.length - 4);
    else return d;
  }
  convertCity(q: string) {
    let position = q.search("City");
    if (position == 0) {
      if (q.includes("City") || q.includes("City")) {
        return q.replace("City", "Tp");
      }
    } else {
      return "Tp " + q.substring(0, q.length - 4);
    }
    return q;
  }
  showOutputNum(streamCamera: any) {
    let luongCam: any = streamCamera;
    luongCam.forEach((d, index) => {
      const service = [];
      d.note.num = index + 1;
      d["service"] = service;
      d.output.forEach((o, idx) => {
        if (o.hls?.enable == 1) {
          d.service.push({ numOut: idx + 1, dichvu: "hls" });
        }
        if (o.file?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: "file" });
        if (o.timer?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: "timer" });
        if (o.rtsp?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: "rtsp" });
        if (o.ws?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: "ws" });
        if (o.rtmp?.enable == 1)
          d.service.push({ numOut: idx + 1, dichvu: "rtmp" });
      });
    });
    return luongCam;
  }
  ngAfterViewInit() {
    this.getElement();
  }
  getElement() {
    let clrRow: any;
    let clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    setTimeout(() => {
      clrRow = clrVerticalNav.getElementsByTagName("clr-dg-row");
      if (clrRow.length > 0) {
        for (let i = 0; i < clrRow.length; i++) {
          const btn0 =
            clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[0];
          const dBtn0 = btn0.getElementsByTagName("cds-icon")[0];
          dBtn0.setAttribute("title", "Chọn");
          const btn1 =
            clrRow[i].firstElementChild.getElementsByTagName("BUTTON")[1];
          const dBtn1 = btn1.getElementsByTagName("cds-icon")[0];
          const e = dBtn1.getAttribute("direction");
          if (e == "right") dBtn1.setAttribute("title", "Mở");
          btn1.addEventListener("click", this.onClickButton.bind(this));
        }
      }
    }, 1000);
    const clrVerticalFilter =
      clrVerticalNav.getElementsByTagName("clr-dg-filter");
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName("button")[0];
      clrFilter.addEventListener("click", this.on_click.bind(this));
    }
  }
  onClickButton(e) {
    const a = e.target.parentElement;
    const dBtn0 = a.getElementsByTagName("cds-icon")[0];
    const ie = dBtn0.getAttribute("direction");
    if (ie == "left") {
      dBtn0.setAttribute("title", "Đóng");
      const clrVerticalNav1 = this.verticalNavChildren1.first.nativeElement;
      const clrVerticalFilter1 =
        clrVerticalNav1.getElementsByTagName("clr-dg-filter");
      for (let i = 0; i < clrVerticalFilter1.length; i++) {
        const clrFilter1 =
          clrVerticalFilter1[i].getElementsByTagName("button")[0];
        clrFilter1.addEventListener("click", this.on_click.bind(this));
      }
    } else dBtn0.setAttribute("title", "Mở");
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      const tam = bodyElement.getElementsByClassName(
        "datagrid-filter clr-popover-content ng-star-inserted"
      );
      if (tam.length > 0) {
        const Vertical = tam[0].getElementsByTagName("input")[0];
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
    while (
      this.getParentNode(currentElement) &&
      this.getParentNode(currentElement).nodeName != "HTML"
    ) {
      currentElement = this.getParentNode(currentElement);
    }
    return currentElement;
  }
  getItemDelete(h: any) {
    for (let i = 0; i < h.output.length; ++i) {
      const key = Object.keys(h.output[i]);
      let check = false;
      switch (key[0]) {
        case "hls":
          h.output[i].hls.enable = 0;
          break;
        case "file":
          h.output[i].file.enable = 0;
          break;
        case "timer":
          h.output[i].timer.enable = 0;
          break;
        case "rtsp":
          h.output[i].rtsp.enable = 0;
          break;
        case "rtmp":
          h.output[i].rtmp.enable = 0;
          break;
        case "ws":
          h.output[i].ws.enable = 0;
          break;
      }
    }
    return h;
  }
  findStreamInData(arr: any, data: any) {
    const tam: any = data.input.filter((d) => d.profileID !== arr.profileID);
    return tam;
  }
  deleteInputStream(str: any, streamCamera: any) {
    console.log("capnhat2 deleteInputStream streamCamera1", streamCamera)
    streamCamera.forEach((d, index) => {
      let arrTam = [];
      if (str.profileID === d.profileID) {
        d.output.forEach((e) => {
          if (e.hls?.enable == 1) e.hls.enable = 0;
          if (e.file?.enable == 1) e.file.enable = 0;
          if (e.rtsp?.enable == 1) e.rtsp.enable = 0;
          if (e.rtmp?.enable == 1) e.rtmp.enable = 0;
          if (e.timer?.enable == 1) e.timer.enable = 0;
        });
      }
    });
    console.log("capnhat2 deleteInputStream streamCamera2", streamCamera)

    return streamCamera;
  }
  private checkChangeUpdate(oldObj: any, newObj: any): boolean {
    let kq: boolean = false;
    let tam = oldObj.filter(d => d.cameraId == newObj.cameraID);
    // console.log('tam-----', tam);
    return kq

  }
}
