import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ShareDataService } from 'app/pages/share-data.service';
import { Subscription } from 'rxjs';
import { Preset } from 'src/app/pages/share-data';
import { ApiService } from 'src/app/services/api.service';
// import { SequenceComponent } from '../sequence/sequence.component';

@Component({
  selector: 'app-sequence-app-child',
  templateUrl: './sequence-app-child.component.html',
  styleUrls: ['./sequence-app-child.component.css']
})
export class SequenceAppChildComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  // @ViewChild(SequenceComponent) modalSeq: SequenceComponent;
  sequencename: any = [];
  name: any = '';
  singleSelected: any = [];
  preset: Preset;
  seqId: string;
  subscription: Subscription[] = [];
  constructor(private api: ApiService, private ser: ShareDataService) { }

  ngOnInit(): void {
    this.refresh_sequence();

  }
  ngAfterViewInit() {
    this.subscription.push(this.ser.subscribe('datasequence', msg => {
      if (msg)
        this.refresh_sequence();
    }))
  }
  async refresh_sequence() {
    const res = await this.api.getAllSequence(1, 50);
    // console.log('res', res);
    if (res.status == 'OK')
      this.sequencename = res.data;
  }
  selectionChanged(value: any) {
    this.messageChanged.next(value);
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
