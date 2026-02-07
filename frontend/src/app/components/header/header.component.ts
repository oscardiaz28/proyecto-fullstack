import { Component } from '@angular/core';
import { PolizaService } from '../../services/poliza.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isUploading = false
  hasUploadSuccessfully = false

  constructor( private _polizaService: PolizaService ){}
  
  onFileSelected(event: Event){
    const input = event.target as HTMLInputElement
    if (!input.files || input.files.length === 0) {
      return;
    }
    const file = input.files[0]

    this.isUploading = true

    this._polizaService.uploadExcel( file ).subscribe( {
      next: () => {
        this.isUploading = false
        this.hasUploadSuccessfully = true
      },

      error: (err) => {
        alert("Error al subir el archivo")
        this.isUploading = false
      }
    })

  }

}
