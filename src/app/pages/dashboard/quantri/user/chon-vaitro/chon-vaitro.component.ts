import { debugOutputAstAsTypeScript } from '@angular/compiler';
import { Component, ElementRef, EventEmitter, Inject, Input, OnInit, Output, QueryList, Renderer2, ViewChildren } from '@angular/core';
import { CLR_DIALOG_DATA } from 'clr-dialog';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-chon-vaitro',
  templateUrl: './chon-vaitro.component.html',
  styleUrls: ['./chon-vaitro.component.css']
})
export class ChonVaitroComponent implements OnInit {
  @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  @Input() seletedVaitro: any;
  @Output() changeChon = new EventEmitter<any>();
  // @ViewChildren('clrVerticalNav', { read: ElementRef }) verticalNavChildren!: QueryList<ElementRef>;
  // @ViewChildren('clrVerticalNav1', { read: ElementRef }) verticalNavChildren1!: QueryList<ElementRef>;
  roleName: any = [];
  selected: any = [];
  selectedRole: any = [];
  len: any;
  content: any;
  result: any = [];
  constructor(@Inject(CLR_DIALOG_DATA) public data, private api: ApiService, private elementRef: ElementRef,
    private renderer: Renderer2) {
    this.content = data.content;
    //console.log(this.content)
  }

  ngOnInit(): void {
    //this.refresh_per();
    this.refresh_roles();
    // console.log(this.content);
    this.refresh_per();
    //  this.selectedPer = [];
  }
  async refresh_roles() {
    const res = await this.api.getAllRoles(false);
    // console.log(res)
    if (res.code === 1) {
      this.roleName = res.data;

    }
    //  console.log(this.allRoles)
  }
  private refresh_per() {
    let tam = [];
    this.refresh_roles().then(ax => {
      if (this.seletedVaitro.length > 0) {
        this.seletedVaitro.forEach(d => {
          tam.push(d.roleId);
        });
        // }
        if (tam.length > 0) {
          this.roleName.forEach(x => {
            if (tam.includes(x.roleId)) {
              this.selected.push(x);
            }
          })
          this.selected.forEach(el => {
            this.selectedRole.push({ roleId: el.roleId, roleDescription: el.roleDescription })
          });
        }
      }
      else
        this.selected = [];
    });
    //  }
    // console.log(this.roleName, tam)
  }
  setRight() {
    if (this.selectedRole.length > 0) {
      this.selectedRole.forEach(d => {
        this.result.push(d.roleId);
      })
    } else
      this.result = [];

  }
  selectionChanged(e: any) {
    // console.log(e);
    this.selectedRole = [];
    e.forEach(el => {
      this.selectedRole.push({ roleId: el.roleId, roleDescription: el.roleDescription });
    });
    this.changeChon.emit(this.selectedRole);
    this.len = this.selectedRole.length;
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
