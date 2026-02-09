import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { share_layoutConfigCam } from '../../../services/share-data';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';
import { Subscription } from 'rxjs';
import { ShareDataService } from '../../../services/share-data.service';

@Component({
  selector: 'app-childlistpreset',
  templateUrl: './childlistpreset.component.html',
  styleUrls: ['./childlistpreset.component.css']
})
export class ChildlistpresetComponent implements OnInit {
  @Input() itemPreset: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  username: any = [];
  name: any = '';
  selected: any = [];
  presetId: any = [];
  loading: boolean = false;
  subscription:Subscription[]=[];

  constructor(private auth: AuthService, private api: ApiService,private ser:ShareDataService) {

  }

  ngOnInit(): void {
    this.refreshFavorite();
  }
  ngAfterViewInit() {
   
    setTimeout(() => {
      if (this.itemPreset) {
        let tam = this.itemPreset['data']._id;
        const result = this.username.filter((item: any) =>
          tam.includes(item.Id)
        );
        this.selected = [...result];
      }
      else
        this.selected = [];
    }, 500);
    
      this.subscription.push(this.ser.subscribe('NewSeq', (d: any) => {
      if (d) {
        this.selected=[];
      }
    }))
     this.messageChanged.emit(this.selected);
  }
  async refreshFavorite() {
    this.loading = true;
    this.username = [];
    const res = await this.api.getAllPreset(1, 50);
    if (res.status == 'OK') {
      for (let i = 0; i < res.data.length; i++) {
        let tam = new share_layoutConfigCam();
        tam.Id = res['data'][i]._id;
        tam.Name = res['data'][i].presetName;
        tam.cols = res['data'][i].mCols;
        tam.rows = res['data'][i].mRows;
        tam.dashboard = res['data'][i].dashboard;
        tam.playerConfig = res['data'][i].playerConfig;
        this.username.push(tam);
      }
      this.username.sort((a: any, b: any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
    this.loading = false;
  }
  refresh_userInfor() {
    this.username = [];
    let data: any = this.auth.userInfo?.userData;
    if (data['data'] !== undefined) {
      for (let i = 0; i < data['data'].length; i++) {
        this.username.push(data['data'][i]);
      }
      this.username.sort((a: any, b: any) => (a.Name > b.Name) ? 1 : ((b.Name > a.Name) ? -1 : 0));
    }
  }
  selectionChanged(value: any) {
    this.presetId = [];
    value.forEach((el: any) => {
      this.presetId.push(el.Id);
    });
    this.messageChanged.emit(this.presetId);
  }
  ngOnChanges(changes: SimpleChanges) {
   
    const change = changes['itemPreset'];
    if (!change) return;

    const preset = change.currentValue;

    if (!preset) {
      this.selected = [];
      return;
    }

    const presetList = preset.data?.presetList ?? [];

    this.selected = this.username.filter(
      (item: any) => presetList.includes(item.Id)
    );
  }
   ngOnDestroy() {
    try {
      if (this.subscription) {
        this.subscription.forEach(subscription => { subscription.unsubscribe() });
      }
    } catch (error) {
    }
  
  }


}
