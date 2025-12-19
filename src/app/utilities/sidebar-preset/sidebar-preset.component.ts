import { Component, OnInit, ViewChild } from '@angular/core';
import { ConfirmComponent } from '../confirm/confirm.component';
import { share_layoutConfigCam } from 'app/pages/share-data';
// import { ClrDialogService } from 'clr-dialog';
import { SequenceComponent } from '../modal/sequence/sequence.component';
import { PresetAppComponent } from '../modal/preset-app/preset-app.component';
import { ShareDataService } from 'app/pages/share-data.service';
import { SequenceAppComponent } from '../modal/sequence-app/sequence-app.component';
import { ChildlistpresetComponent } from '../modal/childlistpreset/childlistpreset.component';
import { PresetComponent } from '../modal/preset/preset.component';


@Component({
  selector: 'app-sidebar-preset',
  templateUrl: './sidebar-preset.component.html',
  styleUrls: ['./sidebar-preset.component.css']
})
export class SidebarPresetComponent implements OnInit {
  @ViewChild(ConfirmComponent) modalfavList: ConfirmComponent;
  lst: share_layoutConfigCam;
  title: string;
  shapeTitle: string
  constructor(private sharedData: ShareDataService) { }
  rootDirectory: any[] = [
    {
      name: "Quản lý Preset",
      icon: "folder",
      expanded: false,
      files: [
        {
          icon: "calendar",
          name: "Thêm Preset",
          active: false
        },
        {
          icon: "line-chart",
          name: "Thông tin Preset",
          active: false
        },
      ]
    },
    {
      name: "Quản lý Sequence",
      icon: "folder",
      expanded: false,
      files: [
        {
          icon: "line-chart",
          name: "Thông tin Sequence",
          active: false
        },
        {
          icon: "dashboard",
          name: "Thực hiện Sequence",
          active: false
        },
      ]
    },

  ];
  ngOnInit(): void {
  }
  openFile(directoryName: any, file: any) {
    // console.log('fasfas', directoryName, file);
    this.rootDirectory.forEach(r => {
      r.files.forEach(d => {
        d.active = false;
      })
    })
    file.active = true;
    switch (file.name) {
      case 'Thêm Preset':
        this.lst = new share_layoutConfigCam();
        let tam = {
          Id: '',
          Name: '',
          dashboard: [],
          playerConfig: [],
          title: 'Thêm preset',
          shapeTitle: 'plus-circle',
        }
        // this.openDialog(PresetAppComponent, tam);
        break;
      case 'Thông tin Sequence':
        // this.openDialog(SequenceComponent, 'abc');
        break;
      case 'Thực hiện Sequence':
        // this.openDialog(SequenceAppComponent, 'abc');
        break;
      case 'Thông tin Preset':
        // this.openDialog(PresetComponent, 'abc');
        break;
    }

  }
  // openDialog(t: any, data: any) {
  //   const dialogRef = this._clrDialogService.open(t, { data: { content: data } });
  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       switch (t) {
  //         case PresetAppComponent:
  //           this.sharedData.transferData('UpdateFavoriteLayout', result.data);
  //           break;
  //         case SequenceComponent:
  //           break;
  //       }


  //     }

  //   });
  // }
  nodeExpandedChange(e, direct) {
    // console.log(e, direct)
    if (e) {
      direct.icon = 'folder-open';
    } else
      direct.icon = 'folder';
  }

}
