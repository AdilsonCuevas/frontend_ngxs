import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastrModule } from 'ngx-toastr';
import { ListUser } from './list-user';
import { NgxsModule } from '@ngxs/store';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { ContactState } from '../store/contacto.state';
import { RouterTestingModule } from '@angular/router/testing';

describe('ListUser', () => {
  let component: ListUser;
  let fixture: ComponentFixture<ListUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListUser],
      imports: [
        ToastrModule.forRoot(),
        NgxsModule.forRoot([ContactState]),
        NgxsStoragePluginModule.forRoot({
          keys: ['contacto']
        }),
        RouterTestingModule
      ],
    })
      .compileComponents();

    fixture = TestBed.createComponent(ListUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
