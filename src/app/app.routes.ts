import { Routes } from '@angular/router';
import { DashboardComponent } from './features/private/dashboard/dashboard.component';
import { FormDemandeComponent } from './features/public/form-demande/form-demande.component';
import { ListDemandeComponent } from './features/private/demande-rv/list-demande/list-demande.component';
import { LoginComponent } from './features/public/login/login.component';
import { PatientComponent } from './features/public/patient/patient.component';
import { RvComponent } from './features/private/demande-rv/rv/rv.component';
import { PublicComponent } from './features/public/public.component';
import { PrivateComponent } from './features/private/private.component';
//import { isConnectGuard } from './core/guards/is-connect.guard';
import { isConnectChildGuard } from './core/guards/is-connect-child.guard';

export const routes: Routes = [

    //private route
    {
        path:"private",
        component:PrivateComponent,
        canActivate: [isConnectChildGuard],
        canActivateChild: [isConnectChildGuard],
        children: [
            {
                path: "",
                redirectTo: "dash",
                pathMatch: "full"
            },
            { 
                path: "dash",
                component: DashboardComponent 
            },
            {
                path: "list-demande", 
                component: ListDemandeComponent
            },
            {
                path: "create-demande", 
                component: FormDemandeComponent
            },

    ]},
     
    //public route
    {
        path:"public",
        component:PublicComponent,
        children: [
            {
                path: "",
                redirectTo: "login",
                pathMatch: "full"
            },
            {
                path: "login", 
                component: LoginComponent
            },
            {
                path: "create-patient", 
                component: PatientComponent
            },
        ]
    },
    {path: "",redirectTo: "/public", pathMatch: "full"},
    {path: "**", redirectTo: "/public/login" }
    
];
