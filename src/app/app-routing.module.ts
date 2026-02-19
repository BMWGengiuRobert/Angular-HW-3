import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TableComponent } from './feature/passengers/components/table/table.component';
import { PassengerDetailsComponent } from './feature/passengers/components/passenger-details/passenger-details.component';
import { StatisticsOverviewComponent } from './feature/passengers/components/statistics-overview/statistics-overview.component';

const routes: Routes = [
    { path: '', component: TableComponent },
    { path: 'statistics', component: StatisticsOverviewComponent },
    { path: 'passenger/:id', component: PassengerDetailsComponent },
    { path: '**', redirectTo: '' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
