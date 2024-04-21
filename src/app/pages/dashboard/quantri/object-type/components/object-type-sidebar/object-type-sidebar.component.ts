import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

interface IFilterFormData {
  objectName: string;
  cameraGroup: string;
  aiEngine: string;
  types: string;
}

@Component({
  selector: 'app-object-type-sidebar',
  templateUrl: './object-type-sidebar.component.html',
  styleUrls: ['./object-type-sidebar.component.css'],
})
export class ObjectTypeSidebarComponent implements OnInit {
  isOpenSidebar: boolean;
  filterInitData: IFilterFormData = {
    objectName: '',
    cameraGroup: '',
    aiEngine: '',
    types: '',
  };
  filterDataForm: FormGroup;

  constructor() {
    this.isOpenSidebar = true;
    this.filterDataForm = new FormGroup({
      objectName: new FormControl(this.filterInitData.objectName),
      cameraGroup: new FormControl(this.filterInitData.cameraGroup),
      aiEngine: new FormControl(this.filterInitData.aiEngine),
      types: new FormControl(this.filterInitData.types),
    });
  }

  ngOnInit() {}

  handleCollapseSidebar() {
    this.isOpenSidebar = !this.isOpenSidebar;
    const gutterEl = document.getElementsByClassName('gutter');

    if (this.isOpenSidebar) {
      gutterEl[0].classList.remove('hide-gutter');
    } else {
      gutterEl[0].classList.add('hide-gutter');
    }

    setTimeout(() => {
      const wleft = document.getElementById('object-type-left').offsetWidth;
      const wlc = 'calc(100% - ' + wleft + 'px)';
      document.getElementById('object-type-right').style.width = wlc;
    }, 300);
  }

  handleFilterData() {
    console.log(this.filterDataForm.value);
  }
}
