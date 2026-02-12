import { Injectable } from '@angular/core';
import { MOCK_DEMANDES } from '@mocks';
import { DemandeListReponse, DemandeRVFilterModel } from '../../models/demande.model';
import { environment } from '../../../../../environments/environment.development';



@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor() { }

  public getDemandesRV(filterDemande: DemandeRVFilterModel): DemandeListReponse {

    setTimeout(() => {
      console.log("appel du Backend pour récupérer les demandes de RV avec le filtre ");
    }, 1000);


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
    // demandes = demandes.slice(startIndex, endIndex);
    const totalPages = Math.ceil(demandes.length / size);
    // const pages:number[] = [];
    // for(let i=1; i<=totalPages; i++){
    //   pages.push(i);
    // }
  
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    const demandesByPage = demandes.slice(startIndex, endIndex);

    return {
      data: demandesByPage,
      totalPages: totalPages,
      currentPage: page,
      totalItems: demandes.length,
      pages: pages,
      size: size
    };
  }
}
