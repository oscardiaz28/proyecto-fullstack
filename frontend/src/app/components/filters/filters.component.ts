import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { BancoService } from '../../services/banco.service';
import { MonedaService } from '../../services/moneda.service';
import { Banco } from '../../interfaces/banco.model';
import { Moneda } from '../../interfaces/moneda.model';
import { PolizaFilters } from '../../interfaces/filter.model';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.css'
})
export class FiltersComponent implements OnInit {

  bancos : Banco[] = []
  monedas : Moneda[] = []
  @Output() filtersChange = new EventEmitter<PolizaFilters>();

  filters = {
    bancoId: null,
    monedaId: null,
    fechaInicio: null,
    fechaFin: null
  }

  constructor( private _bancoService: BancoService, private _monedaService : MonedaService ){}

  ngOnInit(): void {
    this.loadBancos()
    this.loadMonedas()
  }

  emitFilters(){
    this.filtersChange.emit(this.filters)
  }

  loadBancos(){
    this._bancoService.getAllBancos().subscribe( res => {
      this.bancos = res
    })
  }
  loadMonedas(){
    this._monedaService.getAllMonedas().subscribe( res => {
      this.monedas = res
    })
  }

}
