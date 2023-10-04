import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { Subscription } from 'rxjs';
import { resize_scr } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';

@Component({
  selector: 'app-sidebar-nav',
  templateUrl: './sidebar-nav.component.html',
  styleUrls: ['./sidebar-nav.component.css']
})
export class SidebarNavComponent implements AfterViewInit, OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  type: any;
  class_: any;
  icon: any;
  arr: [];
  selected: boolean = false;
  opt: any = {};
  subscription: Subscription;
  // subscrption: Subscription;
  khoa: any = [];
  sig: resize_scr;
  collapsed = false;
  collapseNav = false;
  isFavDataAvailable = false;
  visible = true;
  //cam : boolean;
  prst: boolean = true;
  sidebarHeight: number;
  sidebarExpandedGroupCount: number;
  sidebarAllGroupsHeaderHeight: number;
  sidebarGroupContentHeight: number;
  layout_: boolean = true;
  cam: boolean = true;
  preset_: boolean = true;
  hethong: boolean = false;
  bando: boolean = true;
  loadLive: boolean = true;
  camExpand: boolean = true;

  constructor(
    private hostElement: ElementRef,
    private ser: ShareDataService,
  ) {
    this.subscription = this.ser.subscribe('Live', d => {
      console.log('d',d)
     // this.loadLive = d;
    //  this.ser.transferData('Live', d);
      // if(!d)
      //   this.playback();
      // else
      //   this.live();

    })
   }

  ngOnInit() {
    console.log('Dashboard init');
    // this.subscription = this.ser.subscribe('Live', d => {
    //   this.loadLive = d;
    // });

  }
  playback() {
    //   this.camExpand = false;
    this.subscription = this.ser.subscribe('Playback', d => {
      // console.log('playback', d)
      // this.ser.transferData('Live', !d);
      if (d) {
        // setTimeout(() => {
          //  this.camExpand = false;

          this.preset_ = false;
          this.layout_ = true;
          this.cam = false;
          this.hethong = false;
          this.loadLive = false;
          this.cam = true;
        // }, 10);
        setTimeout(() => {
          this.refresh_navbar();

        }, 100);
      }

    });
  }
  live() {

    this.subscription = this.ser.subscribe('Live', d => {
      if (d) {
        //  setTimeout(() => {
        // this.camExpand = false;
        //  }, 0);
        this.preset_ = true;
        this.layout_ = true;
        this.cam = true;
        this.hethong = false;

        //this.bando = true;
        setTimeout(() => {
          this.refresh_navbar();
        }, 100);
        this.camExpand = true;
        this.loadLive = true;
      }
    })

  }
  Admin() {
    this.subscription = this.ser.subscribe('Admin', d => {
      if (d) {
        //  console.log(d)
        this.hethong = true;
        this.preset_ = false;
        this.layout_ = false;
        this.cam = false;
        // this.loadLive = false;
        setTimeout(() => {
          this.refresh_navbar();
        }, 100);
      }
    })
  }
  cutVideo() {
    // this.subscription = this.ser.subscribe('Admin', d => {
    // if (d) {
    //  console.log(d)
    // setTimeout(() => {
    //   this.cam = false;
    // }, 100);
    this.preset_ = true;
    this.layout_ = true;
    this.cam = true;
    this.hethong = false;
    this.loadLive = true;

  }
  Bando() {
    // setTimeout(() => {
    //   this.cam = false;
    // }, 300);

    this.preset_ = true;
    this.layout_ = true;
    this.cam = true;
    this.hethong = false;
    this.loadLive = true;
  }

  ngAfterViewInit() {
    this.refresh_navbar();
    this.playback();
    this.live();
    this.Admin();
    this.cutVideo();
    this.Bando();
    // this.playBack()

    // setTimeout(() => {
    this.refresh_btn();
    // }, 200);
    this.subscription = this.ser.subscribe("transferTimer", msg => {
      this.collapsed = msg
      //console.log('dd', this.collapsed)
    })

  }

  refresh_navbar() {
    this.sidebarExpandedGroupCount = 0;
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    // const clr = clrVerticalNav.getElementsByClassName('nav-group-content')
    const clrVerticalNavGroups = clrVerticalNav.getElementsByTagName('clr-vertical-nav-group');
    const groupHeaderHeight = clrVerticalNav.getElementsByClassName('nav-group-content')[0].offsetHeight;
    const navToggleButtons = clrVerticalNav.getElementsByClassName('nav-trigger');
    let groupCount = clrVerticalNavGroups.length;
    // console.log(clrVerticalNav);
    // console.log('groupHeaderHeight: ' + groupHeaderHeight);
    if (navToggleButtons.length > 0) {
      groupCount++;
    }
    // console.log('groupCount: ' + groupCount);
    this.sidebarAllGroupsHeaderHeight = groupHeaderHeight * groupCount;
    // console.log(groupCount, groupHeaderHeight);
    for (const group of clrVerticalNavGroups) {
      if (group.classList.contains('is-expanded')) {
        this.sidebarExpandedGroupCount++;
      }
    }
    // console.log('sidebarExpandedGroupCount: ' + this.sidebarExpandedGroupCount);
    this.calculateSidebarHeight();
    this.calculateGroupHeight();
    this.trans_sig_button(true);
    //}
  }

  refresh_btn() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    // const el = document.getElementsByTagName("CLR-VERTICAL-NAV")[0];
    const tam = clrVerticalNav.getElementsByTagName("BUTTON")[0];
    // console.log(tam);
    tam.addEventListener('click', this.on_click.bind(this));
    // tam1.addEventListener('click', this.on_clickIcon.bind(this));
  }

  private trans_sig_button(sig: boolean) {
    this.ser.transferData('resizeSignal', sig);
  }
  on_click(e: any) {
    // console.log(e.target.className);
    //  setTimeout(() => {
    if (this.prst)
      this.ser.transferData('resizeSignalLive', true);
    else
      this.ser.transferData('resizeSignalPlayBack', false);

  }
  on_clickIcon(e: any) {
    //console.log(e.target.className);
    let node = document.getElementsByClassName('navbar')[0];
    let nod = document.getElementsByClassName('preset')[0];

    // let treenode = document.getElementsByClassName(e.target.className);
    // this.type = treenode[0].getAttribute('aria-expanded');
    //  console.log(this.type);
    // if (this.type === 'true') {
    //tam.className = 'myClass';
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
      // node.removeAttribute('navbar');
    }
    //  this.change_node();

  }
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
  get_element(e) {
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

  onWindowResize(event) {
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
    this.sidebarGroupContentHeight = Math.floor(allGroupsContentHeight / this.sidebarExpandedGroupCount - 6);
    // console.log('allGroupsContentHeight: ' + allGroupsContentHeight);
    //console.log('sidebarGroupContentHeight: ' + this.sidebarGroupContentHeight);
  }
}
