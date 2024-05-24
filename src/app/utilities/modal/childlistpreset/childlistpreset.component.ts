//import { assertNotNull } from '@angular/compiler/src/output/output_ast';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { share_layoutConfigCam } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-childlistpreset',
  templateUrl: './childlistpreset.component.html',
  styleUrls: ['./childlistpreset.component.css']
})
export class ChildlistpresetComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  username: any = [];
  name: any = '';
  selected: any = [];
  presetId: any = [];
  constructor(private auth: AuthService, private api: ApiService) {
    //  this.messageChanged = new EventEmitter<any>();
  }

  ngOnInit(): void {
    this.refreshFavorite();
  }
  ngAfterViewInit() {
    this.messageChanged.next(this.selected);
    // console.log(this.selected);
  }
  async refreshFavorite() {
    this.username = [];
    const res = await this.api.getAllFavorites();
    console.log(res);
    if (res.data !== undefined) {
      for (let i = 0; i < res['data'].length; i++) {
        let tam = new share_layoutConfigCam();
        tam.Id = res['data'][i].favoriteId;
        tam.Name = res['data'][i].favoriteName;
        tam.cols = res['data'][i].maxCols;
        tam.rows = res['data'][i].maxRows;
        tam.dashboard = JSON.parse(res['data'][i].dashboard);
        tam.playerConfig = JSON.parse(res['data'][i].playerConfig);
        this.username.push(tam);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));

    }

    console.log('item', this.item);
    if (this.item !== '') {
      let tam = this.item['data'].favoriteList;
      this.username.forEach((el, idx) => {
        //   console.log(el);
        if (tam.includes(el.Id)) {
          //let idx = this.username.indexOf(el.Id);
          this.selected.push(this.username[idx]);
          // console.log(idx);

        }
      })
      console.log(this.selected, tam);
    }

  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo.userData;
    //console.log(data.userData);
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
      this.username.sort((a, b) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
  }
  selectionChanged(value: any) {
    // console.log(value.Id);
    this.presetId = [];
    value.forEach(el => {
      this.presetId.push(el.Id);
    });
    //  console.log(this.presetId);
    this.messageChanged.next(this.presetId);
  }
  ngOnChanges(changes: SimpleChanges) {
    for (const propName in changes) {
      if (changes.hasOwnProperty(propName)) {
        if (propName == 'item' && changes[propName].currentValue) {
          // setTimeout(() => {
          console.log('propName', changes[propName].currentValue);
          //   this.getCamToState(this.cameraGroups, this.live)
          // }, 300);
        }


        // console.log(propName);
      }
    }
  }

}
