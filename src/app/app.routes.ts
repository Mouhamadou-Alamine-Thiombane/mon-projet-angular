import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { FormDemandeComponent } from './features/demande-rv/form-demande/form-demande.component';
import { ListDemandeComponent } from './features/demande-rv/list-demande/list-demande.component';
import { PatientComponent } from './features/patient/patient.component';
import { RvComponent } from './features/rv/rv.component';

export const routes: Routes = [
    { path: "dash",
        component: DashboardComponent 
    },
    {path: "form-demande", 
        component: FormDemandeComponent
    },
    {path: "list-demande", 
        component: ListDemandeComponent
    },
    {path: "patient", 
        component: PatientComponent
    },
    {path: "RV", 
        component: RvComponent
    }
];
