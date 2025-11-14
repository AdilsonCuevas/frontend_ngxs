import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastrModule } from 'ngx-toastr';
import { FormUser } from './form-user';
import { NgxsModule } from '@ngxs/store';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { ContactState } from '../store/contacto.state';
import { RouterTestingModule } from '@angular/router/testing';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

describe('FormUser', () => {
  let component: FormUser;
  let fixture: ComponentFixture<FormUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormUser],
      imports: [
        ToastrModule.forRoot(),
        NgxsModule.forRoot([ContactState]),
        NgxsStoragePluginModule.forRoot({
          keys: ['contacto']
        }),
        RouterTestingModule,
        ReactiveFormsModule,
        FormsModule
      ],
    })
      .compileComponents();

    fixture = TestBed.createComponent(FormUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have all required controls', () => {
    const controls = component.form.controls;
    expect(controls['first_name']).toBeTruthy();
    expect(controls['last_name']).toBeTruthy();
    expect(controls['email']).toBeTruthy();
    expect(controls['edad']).toBeTruthy();
  });

  it('should be invalid when empty', () => {
    component.form.reset();
    expect(component.form.valid).toBeFalse();
  });

  it('should require email and validate its format', () => {
    const emailControl = component.form.get('email');

    emailControl?.setValue('');
    expect(emailControl?.hasError('required')).toBeTrue();

    emailControl?.setValue('correo-invalido');
    expect(emailControl?.hasError('email')).toBeTrue();

    emailControl?.setValue('valido@correo.com');
    expect(emailControl?.valid).toBeTrue();
  });

  it('should be valid when all fields are filled correctly', () => {
    component.form.setValue({
      id: '',
      first_name: 'Juan Carlos',
      last_name: 'Correa',
      email: 'carlos@dominio.com',
      edad: 23,
      phones: [
        { number: '3001234567' }
      ]
    });

    expect(component.form.valid).toBeTrue();
  });
});
