
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Config_Cam, resize_scr, ShareData } from 'src/app/pages/share-data';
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
  // camList: any = []
  // configList: any = [];
  // CamUrlList: any = [];
  // responseData: any = [];
  constructor(private ser: ShareDataService, private generalService: GeneralService, private api: ApiService) { }


  ngOnInit() {

  }
  // public refreshLayout(): any {
  //   return this.api.httpCall(this.camUrl + '/api/meta', {}, {}, 'get').then(res => {
  //     // if (res[0].length > 0) {
  //     // this.camList = JSON.parse(res[0].metaValue);
  //     return res;

  //   });
  // }
  // public refreshConfig(): any {
  //   return this.api.httpCall(this.camUrl + this.api.apiLists.camToOrg, {}, {}, 'get').then(res => {
  //     //this.configList = res;
  //     // console.log(res);
  //     return res;
  //   });
  // }
  // public refreshCamUrl(): any {
  //   return this.api.httpCall(this.camUrl + this.api.apiLists.camUrl, {}, {}, 'get').then(res => {
  //     //this.CamUrlList = res;
  //     return res;
  //     //  console.log(res);
  //   });
  // }
  // public getcam_config(api1: any, api2: any): any {
  //   //   console.log(api1)
  //   for (let i = 0; i < api1.length; i++) {
  //     this.Cam_Config = {
  //       url: '', videoID: '', videoName: '', isPlayback: false, autoPlay: false, autoRestart: false, service: 'hls',      //hls
  //       isPTZ: false
  //     }
  //     for (let j = 0; j < api2.length; j++) {
  //       if (api2[j].cameraId === api1[i].cameraId) {
  //         this.Cam_Config.url = api2[j].hls.link; break;
  //       }
  //     }
  //     this.Cam_Config.videoID = api1[i].cameraId;
  //     this.Cam_Config.videoName = api1[i].cameraDescription;
  //     this.Cam_Config.isPTZ = api1[i].ptz.enable == 0 ? false : true;
  //     this.camConfig.push(this.Cam_Config);
  //     // console.log(this.Cam_Config)
  //   }
  //   return this.camConfig;
  // }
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
    // }
  }
  private change_node() {

    let node = document.getElementsByClassName('clr-treenode-caret-icon');
    let treenode = document.getElementsByClassName('clr-tree-node-content-container');
    let btnnode = document.getElementsByClassName('clr-treenode-caret');


    // console.log(treenode);
    // console.log(node);

    // Object.keys(node).forEach(function (key) {
    //   console.log(node[key]);
    // });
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
      tam.className = 'myClass';
      tam1.setAttribute('direction', 'up');
      this.trans_sig_button(true);
    }
    else {
      tam1.setAttribute('direction', 'down');
      this.trans_sig_button(false);
    }
    this.change_node();

  }
  private trans_sig_button(sig: boolean) {
    let new_sig = new resize_scr();
    new_sig.tin_hieu = sig;
    this.ser.currentDetail.next(new_sig);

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
