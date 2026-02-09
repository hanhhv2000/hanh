import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ShareDataService } from '../../../services/share-data.service';
import { share_layoutConfigCam } from '../../../services/share-data';
// import { share_layoutConfigCam } from 'app/pages/share-data';
// import { ShareDataService } from 'app/pages/share-data.service';


@Component({
  selector: 'app-preset-app',
  templateUrl: './preset-app.component.html',
  styleUrls: ['./preset-app.component.css']
})
export class PresetAppComponent implements OnInit {
  content: any;
  title = '';
  shapeTitle: string = '';
  btn_title?: string;
  shape?: string;
  status?: string;
  ten?: string;
  presetForm: FormGroup;
  isModalOpen: boolean = false;
  data: any;

  constructor(private fb: FormBuilder, private ser: ShareDataService) {
    this.presetForm = this.fb.group({
      ten: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(32),
      ]],
    })
  }

  ngOnInit(): void {
    this.isModalOpen = false;
  }
  openModal(title: string, data: any) {
    this.title = title;
    this.data = data;
    this.isModalOpen = true;
    if (this.data.Id === '') {
      this.shapeTitle = this.data.shapeTitle;
       this.presetForm.get('ten')?.setValue('');
    } else {
      this.title = this.data.title;
      this.shapeTitle = this.data.shapeTitle;
      this.presetForm.get('ten')?.setValue(this.data?.Name ?? '');
    }
  }

  closeModal() {
    this.isModalOpen = false;
  }

  onUpdateCreate() {
    let tenpreset = this.presetForm.get('ten')?.value as string;
    let favlist = new share_layoutConfigCam();
    favlist.Id = this.data.Id == '' ? '' : this.ser.replaceSpace(this.data.Id);
    favlist.Name = tenpreset.toString().trimStart().trimEnd();
    favlist.dashboard = this.data.dashboard;
    favlist.playerConfig = this.data.playerConfig;
    favlist.cols = this.data.cols;
    favlist.rows = this.data.rows;
    this.ser.transferData('UpdatePresetLayout', favlist);
    this.isModalOpen = false;
   }
  onClose() {
    this.isModalOpen = false;
  }
}
