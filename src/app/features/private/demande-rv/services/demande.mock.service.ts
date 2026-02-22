import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListReponse, DemandeRVFilterModel } from '../../models/demande.model';
import { environment } from '../../../../../environments/environment.development';
import { delay, Observable, of } from 'rxjs';
import { DemandeServiceIntrface } from './interfaces/demande.interface.service';




@Injectable({
  providedIn: 'root'
})
export class DemandeMockService implements DemandeServiceIntrface {

  constructor() { }
    createDemande(demandeData: any): void {
        throw new Error('Method not implemented.');
    }

  public getDemandesRV(filterDemande: DemandeRVFilterModel): Observable<DemandeListReponse> {

    // setTimeout(() => {
    //   console.log("appel du Backend pour récupérer les demandes de RV avec le filtre ");
    // }, 1000);


    let demandes = [...MOCK_DEMANDES];
    if (filterDemande.statut) {
      demandes = demandes.filter(d => d.statut === filterDemande.statut);
    } 
    if (filterDemande.specialite) {
      demandes = demandes.filter(d => d.specialite === filterDemande.specialite);
    }
    const page = filterDemande.page || 1;
    const size = filterDemande.size || environment.limit || 5;
    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;
    const totalPages = Math.ceil(demandes.length / size);
    //const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages:number[]=Array.from({ length: totalPages }, (_, i) => i + 1);
    const demandesByPage = demandes.slice(startIndex, endIndex);

    return of ({
      data: demandesByPage,
      totalPages: totalPages,
      currentPage: page,
      totalItems: demandes.length,
      pages: pages,
      size: size
    })
    .pipe(
        delay(3000)
    );
  }
}
