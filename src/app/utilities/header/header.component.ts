
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ShareData } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';
//import { Button } from 'protractor';
import { ApiService } from 'src/app/services/api.service';
import { GeneralService } from 'src/app/services/general.service';
//import { GeneralService } from 'src/app/services/general.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, AfterViewInit {
  type: any;
  class_: any;
  icon: any;
  arr: [];
  selected: boolean = false;
  opt: any = {};
  camList: any = []
  configList: any = [];
  CamUrlList: any = [];
  constructor(private ser: ShareDataService, private generalService: GeneralService, private api: ApiService) { }
  camUrl = this.api.APIUrl;
  ngOnInit() {
    // console.log('tam');
    // console.log(this.api.APIUrl);//
    this.refreshLayout();
    this.refreshConfig();
    this.refreshCamUrl();
  }
  refreshLayout() {
    this.api.httpCall(this.camUrl + '/api/meta', {}, {}, 'get').then(res => {
      this.camList = JSON.parse(res[0].metaValue);
    });
  }
  refreshConfig() {
    this.api.httpCall(this.camUrl + this.api.apiLists.camToOrg, {}, {}, 'get').then(res => {
      this.configList = res;
      // console.log(res);
    });
  }
  refreshCamUrl() {
    this.api.httpCall(this.camUrl + this.api.apiLists.camUrl, {}, {}, 'get').then(res => {
      this.CamUrlList = res;
      console.log(res);
    });
  }
  logout() {
    // this.generalService.logout();
  }
  ngAfterViewInit() {
    const tam = document.getElementsByTagName("BUTTON")[0];
    let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    // console.log(tam);
    // console.log(tam1);
    tam1.setAttribute('shape', 'rewind');
    tam1.setAttribute('solid', 'true');
    this.type = tam.getAttribute('aria-expanded');
    tam.addEventListener('click', this.onclick.bind(this));
    tam.className = 'myClass';
    // console.log(this.type);
    if (this.type === 'true') {
      tam1.setAttribute('direction', 'up');
    }
    else {
      tam1.setAttribute('direction', 'down');
    }
    this.change_node();

  }
  private change_node() {
    let node = document.getElementsByClassName('clr-treenode-caret-icon');
    let treenode = document.getElementsByClassName('clr-tree-node-content-container');
    let btnnode = document.getElementsByClassName('clr-treenode-caret');


    //console.log(treenode);
    for (var i = 0; i < node.length; i++) {
      let t = treenode[i].getAttribute('aria-expanded');
      node[i].setAttribute('shape', 'play');
      node[i].setAttribute('solid', 'true');
      btnnode[i].addEventListener('click', this.btn_onclick.bind(this));
      if (t === "true") {
        node[i].setAttribute('direction', 'right');
      }
      else {
        node[i].setAttribute('direction', 'up');
      }
    }
  }
  public btn_onclick(event: any) {
    let str = event.target.className;
    let s = str.indexOf('ng-tns');
    str = str.substring(s);
    //  let ch = 'clr-treenode-caret-icon' + ' ' + str;
    let node = document.getElementsByClassName('clr-treenode-caret-icon' + ' ' + str);
    let treenode = document.getElementsByClassName('clr-tree-node-content-container' + ' ' + str);
    //'clr-treenode-caret-icon ng-tns-c44-15'
    let t = treenode[0].getAttribute('aria-expanded');
    if (t === "true") {
      node[0].setAttribute('direction', 'right');
      if (str = 'ng-tns-c44-14') {
        this.change_node();
      }
    }
    else {
      node[0].setAttribute('direction', 'up');
    }
    // console.log(ch);
    // console.log(str);
    // //console.log(treenode);
    // console.log(event.target.className);
  }
  public onclick(event: any) {

    let tam = document.getElementsByTagName("BUTTON")[0];
    let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    //console.log(tam1);
    this.type = tam.getAttribute('aria-expanded');
    // tam.addEventListener('click', this.onclick.bind(this));
    //  console.log(this.type);
    if (this.type === 'true') {
      // this.renderer2.removeClass(this.elementRef.nativeElement, 'myClass');
      //  console.log('abc');
      tam.className = 'myClass';
      tam1.setAttribute('direction', 'up');
    }
    else {
      tam1.setAttribute('direction', 'down');
    }
    this.change_node();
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
  playerConfig = [
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
      videoID: 'canvas0',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
      videoID: 'canvas1',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
      videoID: 'canvas2',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.62:80/streams/62384ff77207160013116a58/stream/62384ff77207160013116a58.m3u8',
      videoID: 'canvas3',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
      videoID: 'canvas4',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
      videoID: 'canvas5',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
      videoID: 'canvas6',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
      videoID: 'canvas7',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
      videoID: 'canvas8',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=7&subtype=0',
      videoID: 'canvas9',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.62:80/streams/62384f657207160013116a54/stream/62384f657207160013116a54.m3u8',
      videoID: 'canvas10',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:102/cam/realmonitor?channel=1&subtype=1&unicast=true&proto=Onvif',
      videoID: 'canvas11',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:vnpt2019@14.160.231.254:163/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif',
      videoID: 'canvas12',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
      videoID: 'canvas13',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd66c340c8900126bf73e/stream/623bd66c340c8900126bf73e.m3u8',
      videoID: 'canvas14',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'http://10.70.123.28:8030/streams/623bd5d9340c8900126bf73d/stream/623bd5d9340c8900126bf73d.m3u8',
      videoID: 'canvas15',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://yte:ytehcm2021@222.253.44.154:554/cam/realmonitor?channel=15&subtype=0',
      videoID: 'canvas16',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    },
    {
      url: 'rtsp://admin:12345q@z@ngabatanlap.cameraddns.net:1024/Streaming/Channels/01',
      videoID: 'canvas17',
      isPlayback: false,
      autoPlay: false,
      autoRestart: false
    }
  ];
  openFile(directoryName: string, fileName: string) {

    let new_data = new ShareData();
    let obj = this.create_opt_camera(fileName);
    new_data.playerConfig = this.playerConfig;
    new_data.cols = obj['maxCols'];
    new_data.rows = obj['maxRows'];
    new_data.dashboard = obj['dashboard'];
    // console.log(new_data);
    // this.ser.changeDetail(new_data);
    this.ser.currentDetail.next(new_data);

  }
  public doExpand(event: any) {
    // console.log(event.target);
    // let tam = document.getElementsByTagName("BUTTON")[0];
    // let tam1 = document.getElementsByTagName("CDS-ICON")[2];
    //  console.log(tam1);
    // this.class_ = tam.getAttribute('class');
    // this.icon = tam1.getAttribute('shape');
    // tam1.setAttribute('shape', 'rewind');
    // tam1.setAttribute('solid', 'true');
    // // tam1.setAttribute('flip', 'vertical');
    // //tam1.setAttribute('', "solid");
    // // tam1.className = 'is-solid';
    // console.log(this.icon);
    // this.type = tam.getAttribute('aria-expanded');
    // console.log(this.type);
    // if (this.type === 'true') {
    //   // this.renderer2.removeClass(this.elementRef.nativeElement, 'myClass');
    //   console.log('abc');
    //   tam.className = 'myClass';
    //   tam1.setAttribute('direction', 'up');
    // }
    // else {
    //   tam1.setAttribute('direction', 'down');
    // }
  }

}
