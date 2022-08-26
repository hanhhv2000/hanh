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

  constructor(
    private hostElement: ElementRef,
    private ser: ShareDataService,
  ) { }

  ngOnInit() {
    console.log('Dashboard init');

  }
  playback() {
    // let tam: any = [];
    this.subscription = this.ser.subscribe('Playback', d => {
      if (d) {
        this.preset_ = false;
        this.layout_ = true;
        this.cam = true;
        this.hethong = false;
        setTimeout(() => {
          this.refresh_navbar();
        }, 100);

      }
    });
  }
  live() {
    // let tam: any = [];
    this.subscription = this.ser.subscribe('Live', d => {
      if (d) {
        this.preset_ = true;
        this.layout_ = true;
        this.cam = true;
        this.hethong = false;
        setTimeout(() => {
          this.refresh_navbar();
        }, 100);
      }
    })

  }
  Admin() {
    this.subscription = this.ser.subscribe('Admin', d => {
      if (d) {
        console.log(d)
        this.hethong = true;
        this.preset_ = false;
        this.layout_ = false;
        this.cam = false;
        setTimeout(() => {
          this.refresh_navbar();
        }, 100);
      }
    })
  }

  ngAfterViewInit() {
    this.refresh_navbar();
    this.playback();
    this.live();
    this.Admin();
    // setTimeout(() => {
    this.refresh_btn();
    // }, 200);
    this.subscription = this.ser.subscribe("transferTimer", msg => {
      this.collapsed = msg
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
  // private change_node() {
  //   let node = document.getElementsByClassName('clr-treenode-caret-icon');
  //   let treenode = document.getElementsByClassName('clr-tree-node-content-container');
  //   let btnnode = document.getElementsByClassName('clr-treenode-caret');
  //   let divnode = document.getElementsByClassName('clr-treenode-content');
  // }
  // public btn_onclick(event: any) {
  //   let tree_node = document.getElementsByClassName('node_children');
  //   for (let i = 0; i < tree_node.length; i++) {
  //     tree_node[i].setAttribute('style', 'height: 28px');
  //     const t = tree_node[i].getElementsByTagName("div");
  //     for (let j = 0; j < t.length - 1; j++) {
  //       t[j].setAttribute('style', 'height: 28px');
  //     }
  //   }
  // }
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
    //this.trans_sig_button(true);
    //  }, 300);

    // let treenode = document.getElementsByClassName(e.target.className);
    // if (e.target.className === 'nav-trigger-icon') {
    //   this.type = treenode[0].parentElement.getAttribute('aria-expanded');
    // }
    // else
    //   this.type = treenode[0].getAttribute('aria-expanded');
    // //  console.log(this.type);
    // if (this.type === 'true') {
    //   this.trans_sig_button(true);
    // }
    // else {
    //   this.trans_sig_button(false);
    // }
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
