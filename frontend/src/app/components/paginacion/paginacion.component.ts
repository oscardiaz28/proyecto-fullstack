import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-paginacion',
  standalone: true,
  imports: [],
  templateUrl: './paginacion.component.html',
  styleUrl: './paginacion.component.css'
})
export class PaginacionComponent {

  @Input() total! : number
  @Input() page! : number
  @Input() totalPages!: number

  @Output() pageChange = new EventEmitter<number>();

  prev(){
    this.pageChange.emit(-1)
  }

  next(){
    if( this.page > this.totalPages ) return;
    this.pageChange.emit(1)
  }

}
