import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListUser } from './contactos/list-user/list-user';
import { FormUser } from './contactos/form-user/form-user';

const routes: Routes = [
  { path: '', component: ListUser },
  { path: 'form', component: FormUser },
  { path: 'edit/:id', component: FormUser },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
