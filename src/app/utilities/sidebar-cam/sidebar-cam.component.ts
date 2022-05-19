import { Component, OnInit } from '@angular/core';
import { ShareDataService } from 'src/app/pages/share-data.service';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-sidebar-cam',
  templateUrl: './sidebar-cam.component.html',
  styleUrls: ['./sidebar-cam.component.css']
})
export class SidebarCamComponent implements OnInit {
  username: any = [];
  layout: any = [];

  constructor(private api: ApiService, private shareData: ShareDataService) { }
  camUrl: string = this.api.APIUrl;

  ngOnInit(): void {
    // this.username = this.shareData.userInfo.userData;
    let data = this.shareData.userInfo.userData;
    console.log(this.shareData.userInfo);

    console.log(data['data']);

  }
  // private get_userData(): any {
  //   this.api.httpCall(this.camUrl + this.api.apiLists.get_username, {}, {}, 'get').then(res => {
  //     let obj = <any>res
  //     // this.username = Object.keys(obj.userData);
  //     this.username.push(obj['userData']['metaId']);
  //     this.layout.push(obj['userData']['metaValue']);
  //     // break;
  //     this.shareData.userInfo = obj;
  //     console.log(this.username);
  //     console.log(this.layout);
  //     console.log(this.shareData.userInfo);
  //     //    res;

  //   });
  // }

}
