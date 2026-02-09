import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Preset } from '../../../services/share-data';
import { ApiService } from '../../../services/api.service';
import { ShareDataService } from '../../../services/share-data.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sequence-app-child',
  templateUrl: './sequence-app-child.component.html',
  styleUrls: ['./sequence-app-child.component.css']
})
export class SequenceAppChildComponent implements OnInit {
  @Input() item: any = [];
  @Output() messageChanged = new EventEmitter<any>();
  sequencename: any = [];
  name: any = '';
  singleSelected: any = [];
  preset!: Preset;
  seqId!: string;
  subscription: Subscription[] = [];
  constructor(private api: ApiService, private ser: ShareDataService) { }

  ngOnInit(): void {
    this.refresh_sequence();
  }
  async refresh_sequence() {
    const res = await this.api.getAllSequence(1, 50);
    if (res.status == 'OK')
      this.sequencename = res.data;
  }
  selectionChanged(value: any) {
    this.messageChanged.next(value);
  }
  ngAfterViewInit() {
    this.subscription.push(this.ser.subscribe('NewSeq', (d: any) => {
      if (d) {
        setTimeout(() => {
          this.refresh_sequence();
        }, 200);
      }
    }))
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
