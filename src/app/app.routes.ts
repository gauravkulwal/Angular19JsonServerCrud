import { Routes } from '@angular/router';
import { ViewComponent } from './Employee/view/view.component';
import { CreateComponent } from './Employee/create/create.component';


export const routes: Routes = [
    {path:'', redirectTo:'list', pathMatch:'full'},
    {path:'list', component:ViewComponent},
    {path:'add', component:CreateComponent}
];
