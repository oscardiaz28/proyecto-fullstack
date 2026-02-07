import { Component, OnInit } from '@angular/core';
import { PolizaService } from '../../services/poliza.service';
import { Poliza } from '../../interfaces/poliza.model';
import { PolizasTableComponent } from "../../components/polizas-table/polizas-table.component";
import { PaginacionComponent } from "../../components/paginacion/paginacion.component";
import { ConfirmModalComponent } from '../../components/confirm-modal/confirm-modal.component';
import { FiltersComponent } from "../../components/filters/filters.component";
import { PolizaFilters } from '../../interfaces/filter.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PolizasTableComponent, PaginacionComponent, ConfirmModalComponent, FiltersComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  polizas: Poliza[] = []
  total = 0
  totalPages = 1
  page = 1
  limit = 10
  showConfirmModal = false
  deleteId : number | null = null
  
  filters: PolizaFilters = {};

  constructor(private _polizaService: PolizaService) { }

  ngOnInit(): void {
    this.loadPolizas()
  }

  onFiltersChange( filters: PolizaFilters ){
    this.filters = filters
    this.page = 1
    this.loadPolizas()
  }

  loadPolizas() {
    this._polizaService.getPolizas({
      page: this.page, limit: this.limit, ...this.filters
    }).subscribe((res) => {
      this.polizas = res.polizas
      this.total = res.data.totalItems,
      this.totalPages = res.data.totalPages
    })
  }

  handleModal(state: boolean) {
    this.showConfirmModal = false
    if (state == true) {
      this._polizaService.deletePoliza(this.deleteId!).subscribe(() => {
        this.loadPolizas()
        this.showConfirmModal = false
      })
    }

  }

  showModal() {
    this.showConfirmModal = true
  }

  delete(id: number) {
    this.showModal()
    this.deleteId = id
  }

  onPageChange(delta: number) {
    const newPage = this.page + delta;
    if (newPage < 1) return;
    this.page = newPage;
    this.loadPolizas()
  }


}
