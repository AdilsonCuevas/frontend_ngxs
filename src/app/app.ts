import { Component, signal } from '@angular/core';
import { v4 as uuidv4 } from 'uuid';
import { Store } from '@ngxs/store';
import { AddContact } from './contactos/store/contacto.action';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');

  // JSON con 5 celdas siguiendo la interfaz IContacto
  contactsMock: any[] = [
    {
      id: uuidv4(),
      first_name: "Juan",
      last_name: "Pérez",
      email: "juan.perez@example.com",
      edad: 28,
      phones: [123456789, 987654321]
    },
    {
      id: uuidv4(),
      first_name: "María",
      last_name: "López",
      email: "maria.lopez@example.com",
      edad: 34,
      phones: [1122334455]
    },
    {
      id: uuidv4(),
      first_name: "Carlos",
      last_name: "García",
      email: "carlos.garcia@example.com",
      edad: 45,
      phones: [6677889900, 5544332211]
    },
    {
      id: uuidv4(),
      first_name: "Ana",
      last_name: "Sánchez",
      email: "ana.sanchez@example.com",
      edad: 22,
      phones: [1029384756]
    },
    {
      id: uuidv4(),
      first_name: "Luis",
      last_name: "Martínez",
      email: "luis.martinez@example.com",
      edad: 31,
      phones: [5647382910, 9081726354]
    }
  ];

  constructor(private store: Store) {
    this.contactsMock.forEach(contact => {
      this.store.dispatch(new AddContact(contact));
    });
  }
}
