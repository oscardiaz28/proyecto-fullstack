import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { PolizaService } from '../../services/poliza.service';
import { PolizaDTO } from '../../interfaces/update-poliza';

@Component({
  selector: 'app-poliza-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './poliza-form.component.html',
  styleUrl: './poliza-form.component.css'
})
export class PolizaFormComponent implements OnInit {

  private fb = inject(FormBuilder)
  private polizaService = inject(PolizaService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)

  polizaId: number | null = null


  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.polizaId = id ? Number(id) : null;
    if( this.polizaId ){
      this.polizaService.getPolizaById(this.polizaId).subscribe( poliza => {
        const { numeroDocumento, numeroOperacion, importe, tipoCambio, equivalenteSoles } = poliza
        this.form.patchValue({
          numeroDocumento, numeroOperacion, importe, tipoCambio, equivalenteSoles
        })
      })
    }
  }

  form = this.fb.group({
    numeroDocumento: ['', Validators.required],
    numeroOperacion: [''],
    importe: [0, Validators.required],
    tipoCambio: [0, Validators.required],
    equivalenteSoles: [0, Validators.required]
  })

  save() {
    if (this.form.invalid) {
      alert("Datos invalidos")
      return;
    }
    const body: PolizaDTO = this.form.getRawValue();
    this.polizaService.updatePoliza(this.polizaId!, body).subscribe( () => {
      this.router.navigate(['/dashboard'])
    })
  }


}
