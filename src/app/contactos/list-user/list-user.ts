import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Observable } from 'rxjs';
import { Store } from '@ngxs/store';
import { IContacto } from '../../interfaces/Contacto';
import { DeleteContact, retrocederContact } from '../store/contacto.action';

@Component({
  selector: 'app-list-user',
  standalone: false,
  templateUrl: './list-user.html',
  styleUrl: './list-user.css',
})
export class ListUser {
  listContacts$: Observable<IContacto[]>;

  constructor(
    private toastr: ToastrService,
    private store: Store
  ) {
    this.listContacts$ = this.store.select(state => state.contacto.contacts);
  }

  deleteContact(id: string) {
    this.store.dispatch(new DeleteContact(id));
    this.toastr.warning('Contacto eliminado correctamente', 'Warning');
  }

  functionsCancelar() {
    this.store.dispatch(new retrocederContact());
    this.toastr.success('se retrocedio la actualizacion de los datos', 'Confirmado');
  }
}
