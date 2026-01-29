import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { Subscription } from 'rxjs';
import { resize_scr } from '../../services/share-data';
import { ShareDataService } from '../../services/share-data.service';

@Component({
  selector: 'app-sidebar-nav',
  templateUrl: './sidebar-nav.component.html',
  styleUrls: ['./sidebar-nav.component.css'],
})
export class SidebarNavComponent implements AfterViewInit, OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  type: any;
  class_: any;
  icon: any;
  arr: any[] = [];
  selected: boolean = false;
  opt: any = {};
  subscription: Subscription[] = [];
  khoa: any = [];
  sig: resize_scr = { tinhieu: false };
  collapsed = false;
  collapseNav = false;
  isFavDataAvailable = false;
  visible = true;
  prst: boolean = true;
  sidebarHeight: number = 0;
  sidebarExpandedGroupCount: number = 0;
  sidebarAllGroupsHeaderHeight: number = 0;
  sidebarGroupContentHeight: number = 0;
  layout_: boolean = true;
  cam: boolean = true;
  preset_: boolean = false;
  hethong: boolean = false;
  loadLive: any;
  camExpand: boolean = true;
  constructor(
    private hostElement: ElementRef,
    private ser: ShareDataService,
  ) { }

  ngOnInit() {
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
      // this.camExpand = false;
      this.loadLive = d;
      this.preset_ = false;
      this.layout_ = true;
      this.cam = true;
      setTimeout(() => {
        this.refresh_navbar();
       
      }, 100);
      //  this.camExpand = true;
    }))


  }

  presets() {
    this.subscription.push(this.ser.subscribe('Presets', d => {
     
      this.loadLive = d;
      this.preset_ = true;
      this.layout_ = true;
      this.cam = true;
      setTimeout(() => {
        this.refresh_navbar();
       
      }, 100);
//  this.camExpand = true;
    }))
  }


  ngAfterViewInit() {
    //  this.camExpand = false;
    // this.refresh_navbar();
    this.playback();
    this.live();
    this.presets();
    this.refresh_btn();
    this.subscription.push(this.ser.subscribe("transferTimer", (msg: any) => {
      this.collapsed = msg
    }))
  }

  refresh_navbar() {
    this.sidebarExpandedGroupCount = 0;
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalNavGroups = clrVerticalNav.getElementsByTagName('clr-vertical-nav-group');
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
    const temp = clrVerticalNav.getElementsByTagName("BUTTON");
    const tam = clrVerticalNav.getElementsByTagName("BUTTON")[0];
    tam.addEventListener('click', this.on_click.bind(this));
  }

  private trans_sig_button(sig: boolean) {
    this.ser.transferData('resizeSignal', sig);
  }
  on_click(e: any) {
    this.prst = !this.prst;
    this.ser.transferData('resize_Signal', this.prst);
    // }
    // else
    // this.ser.transferData('resizeSignalPlayBack', false);

  }
  on_clickIcon(e: any) {
    let node = document.getElementsByClassName('navbar')[0];
    let nod = document.getElementsByClassName('preset')[0];

    if (nod.classList.contains('preset')) {
      nod.classList.remove('preset');
      nod.classList.add('navbar');
      this.trans_sig_button(true);
    }
    else {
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
  get_element(e: any) {
    let tag = e.classList;
    console.log(tag)
  }

  navGroupToggled(isExpanded: boolean, nav: string) {
    if (nav == 'camera')
      this.ser.transferData('navExpand', isExpanded);
    if (isExpanded) {
      this.sidebarExpandedGroupCount++;
    } else {
      this.sidebarExpandedGroupCount--;
    }
    this.calculateGroupHeight();
  }

  onWindowResize(event: any) {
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
      this.sidebarGroupContentHeight = Math.floor(allGroupsContentHeight / this.sidebarExpandedGroupCount - 4);
    }, 300);

    // console.log('allGroupsContentHeight: ' + allGroupsContentHeight);
    //console.log('sidebarGroupContentHeight: ' + this.sidebarGroupContentHeight);
  }
}
