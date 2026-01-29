import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Preset } from '../../../services/share-data';
import { ApiService } from '../../../services/api.service';
import { SequenceComponent } from '../sequence/sequence.component';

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
  preset!: Preset;
  seqId!: string;
  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.refresh_sequence();
  }
  async refresh_sequence() {
    const res = await this.api.getAllSequence(1,50);
    console.log(res)
    if(res.status=='OK')
    this.sequencename = res.data;

  }
  selectionChanged(value: any) {
    // console.log(value);
    this.messageChanged.next(value);
  }
  onAdd() {
    // this.modalSeq.open();
  }

}
