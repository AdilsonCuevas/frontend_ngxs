import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { v4 as uuidv4 } from 'uuid';
import { Store } from '@ngxs/store';
import { Router, ActivatedRoute } from '@angular/router';
import { AddContact, UpdateContact } from '../store/contacto.action';

@Component({
  selector: 'app-form-user',
  standalone: false,
  templateUrl: './form-user.html',
  styleUrl: './form-user.css',
})
export class FormUser implements OnInit {
  form: FormGroup;
  contactId: string | null = '';
  titulo: string = '';

  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private store: Store,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.contactId = this.route.snapshot.paramMap.get('id');

    this.form = this.fb.group({
      id: [''],
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      edad: ['', Validators.required],
      phones: this.fb.array([this.createPhoneField()]),
    });
  }

  ngOnInit() {
    if (this.contactId) {
      this.titulo = "Actualizar Contacto";
      this.store.select(state =>
        state.contacto.contacts.find((contact: any) => contact.id === this.contactId)
      ).subscribe(contact => {
        if (contact) {
          this.form.patchValue(contact);
          // Si tu modelo de phones es array de números, conviértelo al formato necesario para el form
          if (contact.phones && Array.isArray(contact.phones)) {
            const phoneFormGroups = contact.phones.map((num: any) =>
              this.fb.group({
                number: [num, [Validators.required, Validators.minLength(10), Validators.maxLength(12), Validators.pattern('^[0-9]+$')]]
              })
            );
            this.form.setControl('phones', this.fb.array(phoneFormGroups));
          }
        }
      });
    } else {
      this.titulo = "Crear Contacto";
    }
  }

  get phones(): FormArray {
    return this.form.get('phones') as FormArray;
  }

  createPhoneField(): FormGroup {
    return this.fb.group({
      number: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(12), Validators.pattern('^[0-9]+$')]]
    });
  }

  addPhone(): void {
    this.phones.push(this.createPhoneField());
  }

  removePhone(index: number): void {
    if (this.phones.length > 1) {
      this.phones.removeAt(index);
    }
  }

  onSubmit() {
    if (this.form.valid) {
      this.form.patchValue({ id: uuidv4() });

      const formValue = { ...this.form.value };
      formValue.phones = (formValue.phones || []).map((phoneObj: any) => Number(phoneObj.number));

      if (this.contactId) {
        this.toastr.success(`Contacto ${formValue.last_name} Actualizado correctamente`, 'Contacto creado');
        this.store.dispatch(new UpdateContact(formValue, this.contactId));
      } else {
        this.toastr.success(`Contacto ${formValue.last_name} creado correctamente`, 'Contacto creado');
        this.store.dispatch(new AddContact(formValue));
      }


      this.router.navigate(['/']);
    } else {
      this.toastr.error('todos los campos son requeridos', 'Error al guardar');
    }
  }

}
