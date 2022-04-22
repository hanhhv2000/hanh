import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ApiservicesService } from 'src/app/services/api.service';
// import { Router } from '@angular/router';
// import { GeneralService } from 'src/app/services/general.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  @Output() public structureChange: EventEmitter<SidebarComponent> = new EventEmitter<SidebarComponent>();
  selected: any;
  rootDirectory: any[] = [
    {
      name: 'Layout Templates',
      icon: 'folder',
      expanded: true,
      files: [
        {
          name: '1 + 4 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'In The Middle',
              style: 'mid_1_4',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'On The Left',
              style: 'left_1_4',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'On The Right',
              style: 'right _1_4',
              active: false,
            },
          ],
        },
        {
          name: '1 + 5 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom Left Corner',
              style: 'botleft_1_5',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Bottom Right Corner',
              style: 'botright _1_5',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Left Corner',
              style: 'topleft _1_5',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Right Corner',
              style: 'topright _1_5',
              active: false,
            },
          ],
        },
        {
          name: '1 + 7 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom Left Corner',
              style: 'bot_left_conner',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Bottom Right Corner',
              style: 'bot_ right _conner',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Left Corner',
              style: 'top_left_conner',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Right Corner',
              style: 'top_right_conner',
              active: false,
            },
          ],
        },
        {
          name: '1 + 8 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom',
              style: 'bot_1_8',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top',
              style: 'top_1_8',
              active: false,
            },
          ],
        },
        {
          name: '1 + 12 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Bottom Left',
              style: 'bottom_left_1_12',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Bottom Right',
              style: 'bottom_right_1_12',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'In Center',
              style: 'center_1_12',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Left',
              style: 'top_left_1_12',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Right',
              style: 'top_right_1_12',
              active: false,
            },
          ],
        },
        {
          name: '1 + 15 Screens',
          icon: 'folder',
          expanded: false,
          files: [
            {
              icon: 'calendar',
              name: 'Top Left',
              style: 'Top_Left_1_15',
              active: false,
            },
            {
              icon: 'calendar',
              name: 'Top Right',
              style: 'top_right_1_15',
              active: false,
            },
          ],
        },

      ],
    },
    {
      name: 'Files',
      icon: 'folder',
      expanded: false,
      files: [
        {
          icon: 'file',
          name: 'Cover Letter.doc',
          active: false,
        },
      ],
    },
    {
      name: 'Images',
      icon: 'folder',
      expanded: false,
      files: [
        {
          icon: 'image',
          name: 'Screenshot.png',
          active: false,
        },
      ],
    },
  ];
  opt_gv: any = {};


  constructor(private apiservice: ApiservicesService) { }

  ngOnInit() {
    //this.selected = 'mstyle_1_4';
  }

  changeSelected(data, event): void {
    //item.selected = data;
    console.log(data);
    console.log(event);
  }

  create_opt_camera(list: string) {
    let maxCols, maxRows;
    let dashboard = [];
    let opt;
    console.log(list);
    switch (list) {
      case 'mid_1_4':
        {
          opt = {
            //console.log(event);
            maxCols: 4,
            maxRows: 2,
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 2, rows: 2, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 2 }
            ],
          }
          //   console.log(dashboard);
          //  dashboard
          console.log(opt);
          break;
        }
      case 'left_1_4':
        {
          //    console.log(event.value);
          opt = {
            maxCols: 4,
            maxRows: 2,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 }
            ],
            // console.log(dashboard),
            //  dashboard
          }
          break;
        }
      case 'right_1_4':
        {
          opt = {
            maxCols: 4,
            maxRows: 2,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 2, rows: 2, y: 0, x: 2 }
            ],
            // console.log(dashboard),
          }
          break;
        }
      case 'botleft_1_5':
        {
          //  console.log(event.value),
          opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 2, rows: 2, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
            ],
            //   console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'botright_1_5':
        {
          //console.log(event.value),
          opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 2, rows: 2, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
            ],
            //    console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'topleft_1_5':
        {
          opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 4 },
            ],
            //   console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'topright_1_5':
        {
          opt = {
            maxCols: 3,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 2, rows: 2, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
            ],
            // console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'bot_left_conner':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 3, rows: 3, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ],
            //  console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'bot_right_conner':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 3, rows: 3, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },

            ],
            //   console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'top_left_conner':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 3, rows: 3, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },

            ],
            //  console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'top_right_conner':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 3, rows: 3, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },

            ],
          }
          //  console.log(maxCols + ',' + maxRows),
          //   dashboard
          break;
        }
      case 'bot_1_8':
        {
          opt = {
            maxCols: 4,
            maxRows: 6,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 4, rows: 4, y: 2, x: 0 },
            ],
            //console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'top_1_8':
        {
          opt = {
            maxCols: 4,
            maxRows: 6,
            //  dashboard
            dashboard: [
              { cols: 4, rows: 4, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 1 },
              { cols: 1, rows: 1, y: 4, x: 2 },
              { cols: 1, rows: 1, y: 4, x: 3 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 1 },
              { cols: 1, rows: 1, y: 5, x: 2 },
              { cols: 1, rows: 1, y: 5, x: 3 },
            ],
            // console.log(maxCols + ',' + maxRows),
          }
          break;
        }
      case 'bottom_left_1_12':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 2, rows: 2, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'bottom_right_1_12':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 2, rows: 2, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
            ]
          }
          break;
        }
      case 'center_1_12':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 2, rows: 2, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'top_left_1_12':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            // console.log(maxCols + ',' + maxRows);
            // dashboard
          }
          break;
        }
      case 'top_right_1_12':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [

              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 2, rows: 2, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'Top_Left_1_15':
        {
          opt = {
            maxCols: 6,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 3, rows: 3, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 4 },
              { cols: 1, rows: 1, y: 1, x: 5 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 2, x: 5 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'Top_Right_1_15':
        {
          opt = {
            maxCols: 6,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 3, rows: 3, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 5 },
            ]
            //   console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '2_Screens_Col':
        {
          opt = {
            maxCols: 1,
            maxRows: 2,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '3_Screens_Col':
        {
          opt = {
            maxCols: 1,
            maxRows: 3,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
            ]
            //    console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '4_Screens_Col':
        {
          opt = {
            maxCols: 1,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
            ]
          }
          break;
        }
      case '5_Screens_Col':
        {
          opt = {
            maxCols: 1,
            maxRows: 5,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
            ]
            //   console.log(maxCols + ',' + maxRows);
          }
        }
      case '6_Screens_Col':
        {
          opt = {
            maxCols: 1,
            maxRows: 6,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 0 },
            ]
            // console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '7_Screens_Col':
        {
          opt = {
            maxCols: 1,
            maxRows: 7,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 4, x: 0 },
              { cols: 1, rows: 1, y: 5, x: 0 },
              { cols: 1, rows: 1, y: 6, x: 0 },
            ]
          }
          break;
        }
      case '2_Screen_Row':
        {
          opt = {
            maxCols: 2,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
            ]
          }
          break;
        }
      case '3_Screen_Row':
        {
          opt = {
            maxCols: 3,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
            ],
          }
          break;
        }
      case '4_Screen_Row':
        {
          opt = {
            maxCols: 4,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
            ]
            //   console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '5_Screen_Row':
        {
          opt = {
            maxCols: 5,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '6_Screen_Row':
        {
          opt = {
            maxCols: 6,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },

            ]
            //   console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '7_Screen_Row':
        {
          opt = {
            maxCols: 7,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '8_Screen_Row':
        {
          opt = {
            maxCols: 8,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
            ]
          }
          //   console.log(maxCols + ',' + maxRows);
          //dashboard
          break;
        }
      case '9_Screen_Row':
        {
          opt = {
            maxCols: 9,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
              { cols: 1, rows: 1, y: 0, x: 8 },

            ]
            //  console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case '10_Screen_Row':
        {
          opt = {
            maxCols: 10,
            maxRows: 1,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 0, x: 4 },
              //    { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 5 },
              { cols: 1, rows: 1, y: 0, x: 6 },
              { cols: 1, rows: 1, y: 0, x: 7 },
              { cols: 1, rows: 1, y: 0, x: 8 },
              { cols: 1, rows: 1, y: 0, x: 9 },
            ]
          }

          break;
        }
      case 'Bottom_2_8':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 2, rows: 2, y: 2, x: 0 },
              { cols: 2, rows: 2, y: 2, x: 2 },

            ]
            //       console.log(maxCols + ',' + maxRows);
          }
          break;
        }
      case 'Left_2_8':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 0, x: 3 },
              { cols: 1, rows: 1, y: 1, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 3 },
              { cols: 2, rows: 2, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
          }
          //          console.log(maxCols + ',' + maxRows);
          //  dashboard
          break;
        }
      case 'Right_2_8':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 1, rows: 1, y: 0, x: 0 },
              { cols: 1, rows: 1, y: 0, x: 1 },
              { cols: 2, rows: 2, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 1, x: 0 },
              { cols: 1, rows: 1, y: 1, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 2, rows: 2, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
            ]
          }
          //   console.log(maxCols + ',' + maxRows);
          //  dashboard
          break;
        }
      case 'Top_2_8':
        {
          opt = {
            maxCols: 4,
            maxRows: 4,
            //  dashboard
            dashboard: [
              { cols: 2, rows: 2, y: 0, x: 0 },
              { cols: 2, rows: 2, y: 0, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 0 },
              { cols: 1, rows: 1, y: 2, x: 1 },
              { cols: 1, rows: 1, y: 2, x: 2 },
              { cols: 1, rows: 1, y: 2, x: 3 },
              { cols: 1, rows: 1, y: 3, x: 0 },
              { cols: 1, rows: 1, y: 3, x: 1 },
              //   { cols: 4, rows: 2, y: 2, x: 4 },
              { cols: 1, rows: 1, y: 3, x: 2 },
              { cols: 1, rows: 1, y: 3, x: 3 },
            ]
          }
          break;
        }
      case 'chon':
        {
          alert("Lỗi");
          break;
        }
    }
    return opt;
  }
  openFile(directoryName: string, fileName: string) {
    /* ... */
    console.log(fileName);
    let obj = this.create_opt_camera(fileName);
    //  this.router.navigate(['/dashboard/display-cam']);
    //console.log(directoryName + ',' + obj);
    console.log(obj);
    this.apiservice.maxcols = obj['maxCols'];
    this.apiservice.maxrows = obj['maxRows'];
    this.apiservice.dash_board = obj['dashboard'];
    console.log(obj['maxCols']);
  }
}
