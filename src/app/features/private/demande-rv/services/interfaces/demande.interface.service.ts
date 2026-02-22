import { Observable } from "rxjs";
import { DemandeListReponse, DemandeRVFilterModel } from "../../../models/demande.model";

export interface DemandeServiceIntrface {
    createDemande(demandeData: any): void;
    getDemandesRV(filterDemande: DemandeRVFilterModel): Observable<DemandeListReponse>;
}