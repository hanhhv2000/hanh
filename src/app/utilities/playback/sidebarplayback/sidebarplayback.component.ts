import { Component, ElementRef, OnInit, QueryList, ViewChildren } from '@angular/core';
import { Subscription } from 'rxjs';
import { resize_scr } from 'src/app/pages/share-data';
import { ShareDataService } from 'src/app/pages/share-data.service';

@Component({
  selector: 'app-sidebarplayback',
  templateUrl: './sidebarplayback.component.html',
  styleUrls: ['./sidebarplayback.component.css']
})
export class SidebarplaybackComponent implements OnInit {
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

  sidebarHeight: number;
  sidebarExpandedGroupCount = 0;
  sidebarAllGroupsHeaderHeight: number;
  sidebarGroupContentHeight: number;
  constructor(private hostElement: ElementRef,
    private ser: ShareDataService,) { }

  ngOnInit(): void {
  }
  ngAfterViewInit() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalNavGroups = clrVerticalNav.getElementsByTagName('clr-vertical-nav-group');
    const groupHeaderHeight = clrVerticalNav.getElementsByClassName('nav-group-content')[0].offsetHeight;
    const navToggleButtons = clrVerticalNav.getElementsByClassName('nav-trigger');
    let groupCount = clrVerticalNavGroups.length;
    // console.log(clrVerticalNav, navToggleButtons);
    if (navToggleButtons.length > 0) {
      groupCount++;
    }

    this.sidebarAllGroupsHeaderHeight = groupHeaderHeight * groupCount;
    // console.log(groupCount, groupHeaderHeight);
    for (const group of clrVerticalNavGroups) {
      if (group.classList.contains('is-expanded')) {
        this.sidebarExpandedGroupCount++;
      }
    }

    this.calculateSidebarHeight();
    this.calculateGroupHeight();

    setTimeout(() => {
      this.refresh_btn();
      // this.change_node();
    }, 200);

    this.subscription = this.ser.subscribe("transferTimer", msg => {
      this.collapsed = msg
    })
  }
  refresh_btn() {
    const el = document.getElementsByTagName("CLR-VERTICAL-NAV")[0];
    const tam = el.getElementsByTagName("BUTTON")[0];
    tam.addEventListener('click', this.on_click.bind(this));
    // tam1.addEventListener('click', this.on_clickIcon.bind(this));
  }
  on_click(e: any) {
    console.log(e.target.className);
    let treenode = document.getElementsByClassName(e.target.className);
    if (e.target.className === 'nav-trigger-icon') {
      this.type = treenode[0].parentElement.getAttribute('aria-expanded');
    }
    else
      this.type = treenode[0].getAttribute('aria-expanded');
    //  console.log(this.type);
    if (this.type === 'true') {
      this.trans_sig_button(true);
    }
    else {
      this.trans_sig_button(false);
    }
  }
  private trans_sig_button(sig: boolean) {
    let newsig = new resize_scr();
    newsig.tinhieu = sig;
    this.ser.changeTinhieu(newsig);
    // console.log(newsig.tinhieu);
  }
  navGroupToggled(isExpanded: boolean) {
    if (isExpanded) {
      this.sidebarExpandedGroupCount++;
    } else {
      this.sidebarExpandedGroupCount--;
    }

    this.calculateGroupHeight();
  }

  onWindowResize(event) {
    this.calculateSidebarHeight();
    this.calculateGroupHeight();
  }

  private calculateSidebarHeight() {
    const styles = getComputedStyle(this.hostElement.nativeElement);

    this.sidebarHeight = parseInt(styles.height, 10);
    // console.log(styles, this.sidebarHeight);
  }

  private calculateGroupHeight() {
    const allGroupsContentHeight = this.sidebarHeight - this.sidebarAllGroupsHeaderHeight;
    this.sidebarGroupContentHeight = Math.floor(allGroupsContentHeight / this.sidebarExpandedGroupCount - 10);
    //console.log(allGroupsContentHeight);
    ///console.log(this.sidebarGroupContentHeight);
  }
}
