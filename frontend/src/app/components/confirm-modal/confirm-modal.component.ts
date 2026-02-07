import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [],
  templateUrl: './confirm-modal.component.html',
  styleUrl: './confirm-modal.component.css'
})
export class ConfirmModalComponent {

  title = "¿Estas seguro de eliminar este registro?"
  message = "Esta acción no puede cancelarse"

  @Output() modalEmitter = new EventEmitter<boolean>();

}
