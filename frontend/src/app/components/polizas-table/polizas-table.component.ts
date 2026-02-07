import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Poliza } from '../../interfaces/poliza.model';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-polizas-table',
  standalone: true,
  imports: [DatePipe, CommonModule, RouterLink],
  templateUrl: './polizas-table.component.html',
  styleUrl: './polizas-table.component.css'
})
export class PolizasTableComponent {

  @Input() polizas: Poliza[] = []
  @Output() delete = new EventEmitter<number>()
 

}
