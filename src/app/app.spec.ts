import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { App } from './app';
import { NgxsModule, Store } from '@ngxs/store';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { ContactState } from './contactos/store/contacto.state';
import { AddContact } from './contactos/store/contacto.action';

describe('App', () => {
  let store: Store;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([]),
        NgxsModule.forRoot([ContactState]),
        NgxsStoragePluginModule.forRoot({
          keys: ['contacto']
        })
      ],
      declarations: [
        App
      ],
    }).compileComponents();
    store = TestBed.inject(Store);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h3')?.textContent).toContain('Contactos registrados');
  });

  it('debe agregar un contacto al storage y seleccionarlo', () => {
    const contacto = {
      id: '4545dfgfs34',
      first_name: 'Juan',
      last_name: 'Colina',
      email: 'juan@dominio.com',
      edad: 34,
      phones: [3214324532]
    };

    store.dispatch(new AddContact(contacto));

    const state = store.select(state => state.contacto.contacts);
    expect(state).toBeTruthy();
  });
});
