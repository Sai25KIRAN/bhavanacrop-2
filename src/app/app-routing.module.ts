import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketListComponent } from './components/ticket-list/ticket-list.component';


const routes: Routes = [
  { path: 'tickets', component: TicketListComponent },
  { path: '', redirectTo: '/tickets', pathMatch: 'full' }, // Default route
  { path: '**', redirectTo: '/tickets' } // Wildcard route for 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }