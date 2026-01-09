import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren, ViewEncapsulation } from '@angular/core';
import { Subscription } from 'rxjs';
import { resize_scr } from '../../services/share-data';
import { ShareDataService } from '../../services/share-data.service';
// import { resize_scr } from 'src/app/pages/share-data';
// import { ShareDataService } from 'src/app/pages/share-data.service';

@Component({
  selector: 'app-sidebar-nav',
  templateUrl: './sidebar-nav.component.html',
  styleUrls: ['./sidebar-nav.component.css'],
  // encapsulation: ViewEncapsulation.None
})
export class SidebarNavComponent implements AfterViewInit, OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  type: any;
  class_: any;
  icon: any;
  arr:any[] =[];
  selected: boolean = false;
  opt: any = {};
  subscription: Subscription[] = [];
  // subscrption: Subscription;
  khoa: any = [];
  sig: resize_scr = {tinhieu:false};
  collapsed = false;
  collapseNav = false;
  isFavDataAvailable = false;
  visible = true;
  
  prst: boolean = true;
  sidebarHeight: number=0;
  sidebarExpandedGroupCount: number=0;
  sidebarAllGroupsHeaderHeight: number=0;
  sidebarGroupContentHeight: number=0;
  layout_: boolean = true;
  cam: boolean = true;
  preset_: boolean = false;
  hethong: boolean = false;
  bando: boolean = true;
  loadLive: any;
  camExpand: boolean = true;
  // group = { layout: false, preset: false, cam: false };
  constructor(
    private hostElement: ElementRef,
    private ser: ShareDataService,
  ) {

  }
  //   toggleGroup(type: 'layout' | 'preset' | 'cam') {
  // this.group[type] = !this.group[type];
// }
  ngOnInit() {
    console.log('Dashboard init');
  }
  playback() {
    this.subscription.push(this.ser.subscribe('Playback', d => {
      this.loadLive = d;
      this.preset_ = false;
      this.layout_ = true;
      this.cam = true;
      setTimeout(() => {
        this.refresh_navbar();
      }, 100);
    }));
  }
  live() {
    this.subscription.push(this.ser.subscribe('Live', d => {
      console.log('LIVE',d)
      this.loadLive = d;
      this.preset_ = false;
      this.layout_ = true;
      this.cam = true;
      // this.hethong = false;
      setTimeout(() => {
        this.refresh_navbar();
      }, 100);
    }))

  }
  // Admin() {
  //   this.subscription.push(this.ser.subscribe('Admin', d => {
  //     this.hethong = true;
  //     this.preset_ = false;
  //     this.layout_ = false;
  //     this.cam = false;
  //     this.loadLive = d;
  //     setTimeout(() => {
  //       this.refresh_navbar();
  //     }, 100);
  //   }));
  // }
  presets() {
    this.subscription.push(this.ser.subscribe('Presets', d => {
      this.loadLive = d;
      this.preset_ = true;
      this.layout_ = true;
      this.cam = true;
      // this.hethong = false;
      setTimeout(() => {
        this.refresh_navbar();
      }, 100);
    }))
  }
  // Bando() {
  //   this.subscription.push(this.ser.subscribe('Bando', d => {
  //     this.preset_ = true;
  //     this.layout_ = true;
  //     this.cam = false;
  //     this.hethong = false;
  //     setTimeout(() => {
  //       this.refresh_navbar();
  //     }, 100);
  //     this.loadLive = d;
  //     this.collapsed = true;
  //   }))
  // }

  ngAfterViewInit() {
    this.refresh_navbar();
    this.playback();
    this.live();
    this.presets();
    this.refresh_btn();
    this.subscription.push(this.ser.subscribe("transferTimer", (msg:any) => {
      this.collapsed = msg
    }))
  }

  refresh_navbar() {
    this.sidebarExpandedGroupCount = 0;
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalNavGroups = clrVerticalNav.getElementsByTagName('clr-vertical-nav-group');
    // console.log('abcd', clrVerticalNavGroups)
    const groupHeaderHeight = clrVerticalNav.getElementsByClassName('nav-group-content')[0].offsetHeight;
    const navToggleButtons = clrVerticalNav.getElementsByClassName('nav-trigger');

    let groupCount = clrVerticalNavGroups.length;
    if (navToggleButtons.length > 0) {
      groupCount++;
    }
    setTimeout(() => {
       this.sidebarAllGroupsHeaderHeight = groupHeaderHeight * groupCount;
    }, 100);
   
    for (const group of clrVerticalNavGroups) {
      if (group.classList.contains('is-expanded')) {
        this.sidebarExpandedGroupCount++;
      }
    }
    this.calculateSidebarHeight();
    this.calculateGroupHeight();
    this.trans_sig_button(true);
  // }
}

refresh_btn() {
  const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
  const tam = clrVerticalNav.getElementsByTagName("BUTTON")[0];
  // console.log('tam', tam);
  tam.addEventListener('click', this.on_click.bind(this));
}

  private trans_sig_button(sig: boolean) {
  this.ser.transferData('resizeSignal', sig);
}
on_click(e: any) {
  // console.log('e', this.prst);
  if (this.prst)
    this.ser.transferData('resizeSignalLive', true);
  else
    this.ser.transferData('resizeSignalPlayBack', false);

}
on_clickIcon(e: any) {
  //console.log(e.target.className);
  let node = document.getElementsByClassName('navbar')[0];
  let nod = document.getElementsByClassName('preset')[0];

  if (nod.classList.contains('preset')) {
    nod.classList.remove('preset');
    nod.classList.add('navbar');
    this.trans_sig_button(true);
  }// tam1.setAttribute('direction', 'up');

  //  node.a('navbar');


  else {
    // tam1.setAttribute('direction', 'down');
    this.trans_sig_button(false);
    if (node.classList.contains('navbar')) {
      node.classList.remove('navbar');
      node.classList.add('preset');
    }
  }
}
ngOnDestroy() {
  if (this.subscription) {
    this.subscription.forEach(subscription => { subscription.unsubscribe() });
  }
}
get_element(e:any) {
  let tag = e.classList;
  console.log(tag)
}

navGroupToggled(isExpanded: boolean) {
  if (isExpanded) {
    this.sidebarExpandedGroupCount++;
  } else {
    this.sidebarExpandedGroupCount--;
  }
  // console.log(this.sidebarExpandedGroupCount);
  this.calculateGroupHeight();
}

onWindowResize(event:any) {
  this.calculateSidebarHeight();
  this.calculateGroupHeight();
}

  private calculateSidebarHeight() {
  const styles = getComputedStyle(this.hostElement.nativeElement);
  this.sidebarHeight = parseInt(styles.height, 10);
  // console.log('sidebarHeight: ' + this.sidebarHeight, styles);
}

  private calculateGroupHeight() {
  const allGroupsContentHeight = this.sidebarHeight - this.sidebarAllGroupsHeaderHeight;
setTimeout(() => {
  this.sidebarGroupContentHeight = Math.floor(allGroupsContentHeight / this.sidebarExpandedGroupCount - 6);
}, 100);
  
  // console.log('allGroupsContentHeight: ' + allGroupsContentHeight);
  //console.log('sidebarGroupContentHeight: ' + this.sidebarGroupContentHeight);
}
}
