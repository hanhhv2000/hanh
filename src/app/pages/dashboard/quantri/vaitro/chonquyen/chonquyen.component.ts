import { Component, ElementRef, EventEmitter, Inject, Input, OnInit, Output, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
//import { Console } from 'console';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chonquyen',
  templateUrl: './chonquyen.component.html',
  styleUrls: ['./chonquyen.component.css']
})
export class ChonquyenComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  @Output() messageChanged = new EventEmitter<any>();
  @Input() selectedPermission: any;
  // @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  // @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  perName: any = [];
  selected: any = [];
  selectedPer: any = [];
  len: any;
  content: any;
  result: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private api: ApiService, private elementRef: ElementRef,
    private renderer: Renderer2) {
    this.content = data.content;
    //console.log(this.content)
  }

  ngOnInit(): void {
    this.refreshPer();
    // console.log(this.content);
    setTimeout(() => {
      this.refresh_per();
    }, 300);

  }
  async refreshPer() {
    const res = await this.api.getAllPermissions();
    // console.log(res)
    if (res.code === 1) {
      this.perName = res.data;
    }
    //  console.log(this.allPermission)
  }
  private refresh_per() {
    // this.perName = this.content.allPermission;
    let tam = [];
    if (this.selectedPermission.length > 0) {
      this.selectedPermission.forEach(d => {
        tam.push(d.permissionId);
      });
    }
    if (tam.length > 0) {
      this.perName.forEach(x => {
        if (tam.includes(x.permissionId)) {
          this.selected.push(x);
        }
      })
      this.selected.forEach(el => {
        this.selectedPer.push({ permissionId: el.permissionId, permissionDescription: el.permissionDescription })
      });
      // this.vaitroForm
    }
    else
      this.selected = [];
    //  }
    // console.log(this.selected)
  }

  selectionChanged(e: any) {
    this.selectedPer = [];
    e.forEach(el => {
      this.selectedPer.push({ permissionId: el.permissionId, permissionDescription: el.permissionDescription });

    });
    this.messageChanged.emit(this.selectedPer);
    this.len = this.selectedPer.length;
    // console.log(this.selectedPer);
  }
  ngAfterViewInit() {
    const clrVerticalNav = this.verticalNavChildren.first.nativeElement;
    const clrVerticalFilter = clrVerticalNav.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter.length; i++) {
      const clrFilter = clrVerticalFilter[i].getElementsByTagName('button')[0];
      clrFilter.addEventListener('click', this.on_click.bind(this))
    }
    const clrVerticalNav1 = this.verticalNavChildren1.first.nativeElement;
    const clrVerticalFilter1 = clrVerticalNav1.getElementsByTagName('clr-dg-filter');
    for (let i = 0; i < clrVerticalFilter1.length; i++) {
      const clrFilter1 = clrVerticalFilter1[i].getElementsByTagName('button')[0];
      clrFilter1.addEventListener('click', this.on_click.bind(this))
    }
  }
  on_click(e: any) {
    setTimeout(() => {
      const bodyElement = this.getBodyElement(this.elementRef.nativeElement);
      const tam = bodyElement.getElementsByClassName('datagrid-filter clr-popover-content ng-star-inserted');
      if (tam.length > 0) {
        const Vertical = tam[0].getElementsByTagName('input')[0];
        Vertical.setAttribute("placeholder", "Lọc");
        Vertical.setAttribute("aria-label", "Lọc");
      }
    }, 30);
  }
  getParentNode(node) {
    return this.renderer.parentNode(node);
  }

  getBodyElement(element) {
    let currentElement = element;
    while (this.getParentNode(currentElement) && this.getParentNode(currentElement).nodeName != 'HTML') {
      currentElement = this.getParentNode(currentElement)
    }
    return currentElement
  }
}
