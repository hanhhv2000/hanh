import { Component, OnInit } from '@angular/core';
//import * as console from 'console';
import { ToastrService } from 'ngx-toastr';
//import { targetIcon} from '@cds/core/icon';
//import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
//import { ApiservicesService } from 'src/app/services/api.service';

import { Config_Cam, ShareData, share_layoutConfigCam, spiner_sig } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';
// import { Router } from '@angular/router';
// import { GeneralService } from 'src/app/services/general.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  // @Output() public found = new EventEmitter<any>();
  selected: boolean = false;
  rootDirectory: any[] = [
    {
      name: 'Layout Templates',
      icon: 'folder',
      expanded: true,
      files: [
        {
          name: '1 + 4 Screens',
          icon: 'folder',
          expanded: false,

          files: [
            {
              icon: 'calendar',
              name: 'In The Middle',
              style: 'mid_1_4',
              active: true,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'On The Left',
              style: 'left_1_4',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'On The Right',
              style: 'right_1_4',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: '1 + 5 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom Left Corner',
              style: 'botleft_1_5',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Bottom Right Corner',
              style: 'botright_1_5',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top Left Corner',
              style: 'topleft_1_5',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top Right Corner',
              style: 'topright_1_5',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: '1 + 7 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom Left Corner',
              style: 'bot_left_conner',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Bottom Right Corner',
              style: 'bot_right_conner',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top Left Corner',
              style: 'top_left_conner',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top Right Corner',
              style: 'top_right_conner',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: '1 + 8 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom',
              style: 'bot_1_8',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top',
              style: 'top_1_8',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: '1 + 12 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom Left',
              style: 'bottom_left_1_12',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Bottom Right',
              style: 'bottom_right_1_12',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'In Center',
              style: 'center_1_12',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top Left',
              style: 'top_left_1_12',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top Right',
              style: 'top_right_1_12',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: '1 Column of Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: '2 Screens',
              style: '2_Screens_Col',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '3 Screens',
              style: '3_Screens_Col',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '4 Screens',
              style: '4_Screens_Col',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '5 Screens',
              style: '5_Screens_Col',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '6 Screens',
              style: '6_Screens_Col',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '7 Screens',
              style: '7_Screens_Col',
              active: false,
              enable: true
            },

          ],
        },
        {
          name: '1 Row of Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: '2 Screens',
              style: '2_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '3 Screens',
              style: '3_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '4 Screens',
              style: '4_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '5 Screens',
              style: '5_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '6 Screens',
              style: '6_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '7 Screens',
              style: '7_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '8 Screens',
              style: '8_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '9 Screens',
              style: '9_Screens_Row',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '10 Screens',
              style: '10_Screens_Row',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: '2 + 8 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom',
              style: 'Bottom_2_8',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Left',
              style: 'Left_2_8',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Right',
              style: 'Right_2_8',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: 'Top',
              style: 'Top_2_8',
              active: false,
              enable: true
            },
          ],
        },
        {
          name: 'Equal size screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: '1 Sreen',
              style: '1_Screen',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '2 x 2 Screens',
              style: '2_2_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '3 x 3 Screens',
              style: '3_3_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '3 x 4 Screens',
              style: '3_4_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '4 x 3 Screens',
              style: '4_3_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '4 x 4 Screens',
              style: '4_4_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '4 x 6 Screens',
              style: '4_6_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '5 x 5 Screens',
              style: '5_5_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '6 x 4 Screens',
              style: '6_4_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '6 x 6 Screens',
              style: '6_6_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '6 x 8 Screens',
              style: '6_8_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '6 x 9 Screens',
              style: '6_9_Screens',
              active: false,
              enable: true
            },
            {
              icon: 'calendar',
              name: '7 x 7 Screens',
              style: '7_7_Screens',
              active: false,
              enable: true
            },
          ],
        },

      ],
    },

  ];
  camList: any = [];
  dashboardList: any = [];
  opt_gv: any = {};
  opt: any = {};
  objLayout: any = {};
  configList: any = [];
  CamUrlList: any = [];
  responseData: any = [];
  transferData: any = [];
  preset: share_layoutConfigCam;
  khoa: ShareData
  username: any = [];
  data: any = [];


  //-----------------config Cam------------------------------
  Cam_Config: Config_Cam = {
    url: '',          //api/cameras/status?orgId=superorg
    videoID: '',      //api/cameras/all?orgId=superorg
    videoName: '',    //api/cameras/all?orgId=superorg
    isPlayback: false,  //false
    autoPlay: false,    //false
    autoRestart: false, //false
    service: 'hls',      //hls
    isPTZ: false
  }
  // userInfo: any = {
  //   "username": "super1",
  //   "name": "test",
  //   "phoneNumber": "0909897899",
  //   "email": "hn162@yopmail.com",
  //   "orgId": "superOrg",
  //   "roleIds": ["super_admin"],
  //   "birthday": "01/01/1990",
  //   "userData": '',
  //   "status": "mở"
  // }
  //--------------------------------------------------
  camConfig: any = [];

  constructor(private ser: ShareDataService, private api: ApiService, private toast: ToastrService, private shared: ShareDataService) { }
  camUrl = this.api.APIUrl;
  ShareData: ShareData;
  subscription: Subscription;

  //camUrl = this.apiservice.APIUrl;

  style: string = '';
  async ngOnInit() {
    // console.log(this.responseData);
    if (this.responseData.length === 0) {
      this.responseData = await this.refreshLayout();
      this.camList = JSON.parse(this.responseData[1].metaValue);
      this.dashboardList = JSON.parse(this.responseData[0].metaValue);
      //  console.log(this.responseData);
    } else {
      this.camList = JSON.parse(this.responseData[1].metaValue);
      this.dashboardList = JSON.parse(this.responseData[0].metaValue);
    }


    //this.refreshLayout();
    if (this.configList.length === 0) {
      this.configList = await this.refreshConfig();
    }
    if (this.CamUrlList.length === 0) {
      // console.log(this.configList);
      this.CamUrlList = await this.refreshCamUrl();
      //  console.log(this.CamUrlList);
      this.transferData = await this.getcam_config(this.configList, this.CamUrlList);
    }
    await this.get_userData();
    //console.log(this.camConfig);
  }
  public refreshLayout(): any {
    return this.api.httpCall(this.camUrl + '/api/meta', {}, {}, 'get').then(res => {
      return res;

    });
  }
  public refreshConfig(): any {
    return this.api.httpCall(this.camUrl + this.api.apiLists.camToOrg, {}, {}, 'get').then(res => {
      return res;
    });
  }
  public refreshCamUrl(): any {
    return this.api.httpCall(this.camUrl + this.api.apiLists.camUrl, {}, {}, 'get').then(res => {
      //this.CamUrlList = res;
      return res;
      //  console.log(res);
    });
  }
  public getcam_config(api1: any, api2: any): any {
    //   console.log(api1)
    for (let i = 0; i < api1.length; i++) {
      this.Cam_Config = {
        url: '', videoID: '', videoName: '', isPlayback: false, autoPlay: false, autoRestart: false, service: 'hls',      //hls
        isPTZ: false
      }
      if (api1[i].cameraDescription === 'P1_BV ND1') continue;
      for (let j = 0; j < api2.length; j++) {
        if (api2[j].cameraId === api1[i].cameraId) {
          this.Cam_Config.url = api2[j].hls.link; break;
        }
      }
      this.Cam_Config.videoID = api1[i].cameraId;
      this.Cam_Config.videoName = api1[i].cameraDescription;
      this.Cam_Config.isPTZ = api1[i].ptz.enable == 0 ? false : true;
      this.camConfig.push(this.Cam_Config);
      // console.log(this.Cam_Config)
    }
    if (this.camConfig.length > 0) {
      this.trans_sig_pin(true);
      // console.log(this.camConfig)
    }
    return this.camConfig;
  }

  private get_userData(): any {
    this.api.httpCall(this.camUrl + this.api.apiLists.get_username, {}, {}, 'get').then(res => {
      let obj = <any>res
      delete obj.createdBy
      delete obj.createdOn
      delete obj.hashedPassword
      delete obj.modifiedOn
      this.shared.userInfo = obj;
      //   console.log(this.username);
      // console.log(this.layout);
    //  console.log(this.shared.userInfo);
      //    res;

    });
  }
  ngAfterViewInit() {
    // console.log(this.shared.userInfo);

  }

  changeSelected(data, event): void {
    console.log(data);
    console.log(event);
  }

  create_opt_camera(list: string): any {
    let maxCols, maxRows;
    let dashboard = [];

    // console.log(list);
    switch (list) {
      case 'mid_1_4':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 2,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 2, rows: 2, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 2 }
            ],
          }

          break;
        }
      case 'left_1_4':
        {
          //console.log(list);
          this.opt = {
            maxCols: 4,
            maxRows: 2,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 }
            ],
            // console.log(dashboard),
            //  dashboard
          }
          // console.log(this.opt);
          break;
        }
      case 'right_1_4':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 2,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 2, rows: 2, y: 0, x: 2 }
            ],

          }
          //  console.log(this.opt);
          break;
        }
      case 'botleft_1_5':
        {
          //  console.log(event.value),
          this.opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 2, rows: 2, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
            ],
            //   console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'botright_1_5':
        {
          //console.log(event.value),
          this.opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 2, rows: 2, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
            ],
            //    console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'topleft_1_5':
        {
          this.opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 4 },
            ],
            //   console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'topright_1_5':
        {
          this.opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 2, rows: 2, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
            ],
            // console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'bot_left_conner':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 3, rows: 3, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ],
            //  console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'bot_right_conner':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 3, rows: 3, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },

            ],
            //   console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'top_left_conner':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 3, rows: 3, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },

            ],
            //  console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'top_right_conner':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 3, rows: 3, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },

            ],
          }
          //  console.log(maxCols + ',' + maxRows),
          //   dashboard
          break;
        }
      case 'bot_1_8':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 6,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 4, rows: 4, y: 2, x: 0 },
            ],
            //console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'top_1_8':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 6,
            //  dashboard
            dashboard: [
              { cols: 4, rows: 4, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
            ],
            // console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'bottom_left_1_12':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 2, rows: 2, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'bottom_right_1_12':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 2, rows: 2, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
            ]
          }
          break;
        }
      case 'center_1_12':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 2, rows: 2, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'top_left_1_12':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            // console.log(maxCols + ',' + maxRows);
            // dashboard
          }
          break;
        }
      case 'top_right_1_12':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 2, rows: 2, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'Top_Left_1_15':
        {
          this.opt = {
            maxCols: 6,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 3, rows: 3, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'Top_Right_1_15':
        {
          this.opt = {
            maxCols: 6,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 3, rows: 3, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
            ]
            //   console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '2_Screens_Col':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 2,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '3_Screens_Col':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
            ]
            //    console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '4_Screens_Col':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
            ]
          }
          break;
        }
      case '5_Screens_Col':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 5,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
            ]
            //   console.log(maxCols + ',' + maxRows);
          }
        }
      case '6_Screens_Col':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 6,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 0 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '7_Screens_Col':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 7,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 6, x: 0 },
            ]
          }
          break;
        }
      case '2_Screens_Row':
        {
          this.opt = {
            maxCols: 2,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
            ]
          }
          break;
        }
      case '3_Screens_Row':
        {
          this.opt = {
            maxCols: 3,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
            ],
          }
          break;
        }
      case '4_Screens_Row':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
            ]
            //   console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '5_Screens_Row':
        {
          this.opt = {
            maxCols: 5,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '6_Screens_Row':
        {
          this.opt = {
            maxCols: 6,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },

            ]
            //   console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '7_Screens_Row':
        {
          this.opt = {
            maxCols: 7,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '8_Screens_Row':
        {
          this.opt = {
            maxCols: 8,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
            ]
          }
          //   console.log(maxCols + ',' + maxRows);
          //dashboard
          break;
        }
      case '9_Screens_Row':
        {
          this.opt = {
            maxCols: 9,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
              { cols: 1, rows: 1, y: 0, x: 8 },

            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '10_Screens_Row':
        {
          this.opt = {
            maxCols: 10,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              //    { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
              { cols: 1, rows: 1, y: 0, x: 8 },
              { cols: 1, rows: 1, y: 0, x: 9 },
            ]
          }

          break;
        }
      case 'Bottom_2_8':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 2, rows: 2, y: 2, x: 0 },
              { cols: 2, rows: 2, y: 2, x: 2 },

            ]
            //       console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'Left_2_8':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 2, rows: 2, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
          }
          //          console.log(maxCols + ',' + maxRows);
          //  dashboard
          break;
        }
      case 'Right_2_8':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 2, rows: 2, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 2, rows: 2, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
            ]
          }
          //   console.log(maxCols + ',' + maxRows);
          //  dashboard
          break;
        }
      case 'Top_2_8':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 2, rows: 2, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              //   { cols: 4, rows: 2, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
          }
          break;
        }
      case '1_Screen':
        {
          this.opt = {
            maxCols: 1,
            maxRows: 1,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
            ],
          }
          break;
        }
      case '2_2_Screens':
        {
          this.opt = {
            maxCols: 2,
            maxRows: 2,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 }
            ]
          }
          break;
        }
      case '3_3_Screens':
        {
          this.opt = {
            maxCols: 3,
            maxRows: 3,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 }
            ]
          }
          break;
        }
      case '3_4_Screens':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 3,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 }
            ]
          }
          break;
        }
      case '4_3_Screens':
        {
          this.opt = {
            maxCols: 3,
            maxRows: 4,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 }
            ]
          }
          break;
        }
      case '4_4_Screens':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 }

            ]
          }
          break;
        }
      case '4_6_Screens':
        {
          this.opt = {
            maxCols: 6,
            maxRows: 4,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 }
            ]
          }
          break;
        }
      case '5_5_Screens':
        {
          this.opt = {
            maxCols: 5,
            maxRows: 5,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 4, x: 4 },
            ]

          }
          break;
        }
      case '6_4_Screens':
        {
          this.opt = {
            maxCols: 4,
            maxRows: 6,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
            ]

          }
          break;
        }
      case '6_6_Screens':
        {
          this.opt = {
            maxCols: 6,
            maxRows: 6,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 4, x: 4 },
              { cols: 1, rows: 1, y: 4, x: 5 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 4 },
              { cols: 1, rows: 1, y: 5, x: 5 },
            ]
          }
          break;
        }
      case '6_8_Screens':
        {
          this.opt = {
            maxCols: 8,
            maxRows: 6,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 6 },
              { cols: 1, rows: 1, y: 1, x: 7 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 6 },
              { cols: 1, rows: 1, y: 2, x: 7 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 6 },
              { cols: 1, rows: 1, y: 3, x: 7 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 4, x: 4 },
              { cols: 1, rows: 1, y: 4, x: 5 },
              { cols: 1, rows: 1, y: 4, x: 6 },
              { cols: 1, rows: 1, y: 4, x: 7 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 4 },
              { cols: 1, rows: 1, y: 5, x: 5 },
              { cols: 1, rows: 1, y: 5, x: 6 },
              { cols: 1, rows: 1, y: 5, x: 7 },
            ]
          }
          break;
        }
      case '6_9_Screens':
        {
          this.opt = {
            maxCols: 9,
            maxRows: 6,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
              { cols: 1, rows: 1, y: 0, x: 8 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 6 },
              { cols: 1, rows: 1, y: 1, x: 7 },
              { cols: 1, rows: 1, y: 1, x: 8 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 6 },
              { cols: 1, rows: 1, y: 2, x: 7 },
              { cols: 1, rows: 1, y: 2, x: 8 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 6 },
              { cols: 1, rows: 1, y: 3, x: 7 },
              { cols: 1, rows: 1, y: 3, x: 8 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 4, x: 4 },
              { cols: 1, rows: 1, y: 4, x: 5 },
              { cols: 1, rows: 1, y: 4, x: 6 },
              { cols: 1, rows: 1, y: 4, x: 7 },
              { cols: 1, rows: 1, y: 4, x: 8 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 4 },
              { cols: 1, rows: 1, y: 5, x: 5 },
              { cols: 1, rows: 1, y: 5, x: 6 },
              { cols: 1, rows: 1, y: 5, x: 7 },
              { cols: 1, rows: 1, y: 5, x: 8 },
            ]
          }
          break;
        }
      case '7_7_Screens':
        {
          this.opt = {
            maxCols: 7,
            maxRows: 7,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 6 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 6 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 6 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 4, x: 4 },
              { cols: 1, rows: 1, y: 4, x: 5 },
              { cols: 1, rows: 1, y: 4, x: 6 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 4 },
              { cols: 1, rows: 1, y: 5, x: 5 },
              { cols: 1, rows: 1, y: 5, x: 6 },
            ]
          }
          break;
        }


    }
    return this.opt;
    // console.log(this.opt)
  }
  get_opt_grid(file: string): any {
    if (this.dashboardList.length > 0) {
      for (let i = 0; i < this.dashboardList.length; i++) {
        // console.log(this.dashboardList[i]);
        if (this.dashboardList[i].Style === file) {
          return this.dashboardList[i].Detail;
          // break;
        }
      }

    }
  }
  // playerConfig = [
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
  //     videoID: 'canvas0',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
  //     videoID: 'canvas1',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
  //     videoID: 'canvas2',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.62:80/streams/62384ff77207160013116a58/stream/62384ff77207160013116a58.m3u8',
  //     videoID: 'canvas3',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
  //     videoID: 'canvas4',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
  //     videoID: 'canvas5',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
  //     videoID: 'canvas6',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
  //     videoID: 'canvas7',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
  //     videoID: 'canvas8',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
  //     videoID: 'canvas9',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
  //     videoID: 'canvas10',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
  //     videoID: 'canvas11',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
  //     videoID: 'canvas12',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
  //     videoID: 'canvas13',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
  //     videoID: 'canvas14',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
  //     videoID: 'canvas15',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
  //     videoID: 'canvas16',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   },
  //   {
  //     url: 'rtsp://admin:12345q@z@ngabatanlap.cameraddns.net:1024/Streaming/Channels/01',
  //     videoID: 'canvas17',
  //     isPlayback: false,
  //     autoPlay: false,
  //     autoRestart: false
  //   }
  // ];
  openFile(ten: string, fileName: string, ele) {
    let new_data = new share_layoutConfigCam();
    let tam_playCof: any = [];
    let t: number = 0;

    let element = document.getElementsByClassName(ele.target.className);
   // console.log(element);
    element[0].addEventListener('mousedown', function (e) { e.preventDefault(); }, false);

    this.objLayout = this.get_opt_grid(fileName); //this.create_opt_camera(fileName);
    if (this.objLayout['dashboard'].length <= this.transferData.length) {
      t = this.objLayout['dashboard'].length;
    }
    else {
      t = this.transferData.length;
    }
    for (let i = 0; i < t; i++) {
      tam_playCof.push(this.transferData[i]);
    }
    new_data.playerConfig = tam_playCof;
    new_data.cols = this.objLayout['maxCols'];
    new_data.rows = this.objLayout['maxRows'];
    new_data.dashboard = this.objLayout['dashboard'];
    new_data.Id = fileName;
    new_data.Name = ten;
    this.shared.layoutConfigCam = new_data;
    //  console.log(this.preset);
    // console.log(this.shared.layoutConfigCam);
    this.ser.currentDetail.next(new_data);
  }
  private trans_sig_pin(sig: boolean) {
    let new_sig = new spiner_sig();
    new_sig.signal = sig;
    this.ser.currentDetail.next(new_sig);
    // console.log(new_sig);
  }
  ngOnDestroy() {
    //this.subscription.unsubscribe();
  }
  saveLayout(LayoutName: string, Name: string): any {
    //console.log('đang save: ' + LayoutName);
    let d: any = [];
    let tam :boolean =false;
    let chuoi: string='';
    let d_data:any ={};
    d.push('super_admin');
    this.data.push(this.shared.layoutConfigCam);
    this.shared.userInfo.roleIds = d;
  //  console.log(this.shared.layoutConfigCam.Id);
    if(this.shared.layoutConfigCam.Id !==''  ){
        let prev_userData = this.shared.userInfo.userData['data'];
        if(prev_userData !== undefined){
              for(let i= 0; i< prev_userData.length;i++)
              {
                if(prev_userData[i].Name=== Name && prev_userData[i].Id=== LayoutName)
                {
                  tam = true;
                //  console.log('Trùng');
                  this.toast.info('Layout đã có trong danh sách', 'Thông báo', {
                    // timeOut: 3000,
                    tapToDismiss: true
                  })
                  break;
                }
              }
              if(!tam){
              const obj = Object.assign({}, this.shared.layoutConfigCam); // convert arr to obj
              this.shared.userInfo.userData['data'].push(obj);
              }
            // chuoi = JSON.stringify(prev_userData.push(this.shared.layoutConfigCam));
        }else
        {
        //  console.log(prev_userData);
          this.shared.userInfo['userData'] = JSON.stringify({ "data": this.data });
          
        }
        chuoi = JSON.stringify(this.shared.userInfo);
        console.log(JSON.parse(chuoi));
        console.log(chuoi);
        this.save_layout(chuoi);
         
      } else
      {
        this.toast.info('Chưa chọn Camera Layout ! ', 'Thông báo', {
          // timeOut: 3000,
          tapToDismiss: true
        })
      }

  }
  save_layout(chuoi: any){
    this.api.httpCall(this.camUrl + this.api.apiLists.tao_Layout, {}, chuoi, 'post').then(res => {
      res
      console.log(res);
        if (res['msg'] == "Successful") {
          //  console.log(res['msg'])
          this.toast.success('Tạo Layout mới thành công!', 'Thông báo', {
            // timeOut: 3000,
            tapToDismiss: true
          })
        } else {
          console.log(res['msg']);
          this.toast.error('Tạo Layout không thành công!', 'Lỗi', {
            // timeOut: 3000,
            tapToDismiss: true
          })
        }
          //this.refreshSerrList();
        }).catch(err => {
          // console.log('Lỗi hệ thống')
        //  this.toastrService.danger(err['error'], 'Thông báo', { duration: this.duration + 2000 })
          console.log(err)
    });
  }
  scrollTo(className: string): void {

    const elementList = document.querySelectorAll('span' + className);
    const elementList_ = document.querySelectorAll("cds-icon");
    const element = elementList[0] as HTMLElement;
    //console.log(elementList);
    // console.log(elementList_);
    // element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  // get_element(e) {
  //   console.log(e)
  // }
  treeNodeOnHover(e, id) {
    let tag = e.fromElement;
    let t = e.target.className;// tag.classList.value;
    let s = t.indexOf('ng-tns');
    let str = t.substring(s);

    let c = document.getElementsByClassName(str + ' ' + id);
    //  console.log(c);
    if (c.length > 0)
      c[0].setAttribute('style', 'visibility:visible');

  }
  treeNodeOutHover(e, id) {
    // let tag = e.fromElement;
    let t = e.target.className;// tag.classList.value;
    let s = t.indexOf('ng-tns');
    let str = t.substring(s);

    let c = document.getElementsByClassName(str + ' ' + id);
    //  console.log(c);
    if (c.length > 0)
      c[0].setAttribute('style', 'visibility:hidden');
  }
}
