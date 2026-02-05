// export enum SpecialiteModel {
//     CARDIOLOGIE = 'Cardiologie',
//     DERMATOLOGIE = 'Dermatologie',
//     PEDIATRIE = 'Pédiatrie',
//     OPHTALMOLOGIE = 'Ophtalmologie'
// }

export type SpecialiteModel = 
    | 'Cardiologie'
    | 'Dermatologie'
    | 'Pédiatrie'
    | 'Ophtalmologie'
    | 'Gynécologie';


// export enum StatutDemandeModel {
//     EN_ATTENTE = 'En attente',
//     ACCEPTEE = 'Acceptée',
//     REFUSEE = 'Refusée'
// }

export type StatutDemandeModel =
    | 'En attente'
    | 'Acceptée'
    | 'Refusée';

export interface DemandeListRVModel {
    id: number;
    dateDemande: string;
    statut: StatutDemandeModel;
    heure: string;
    specialite: SpecialiteModel;
}
class PatientModel {
    constructor(
        public id: number,
        public nom: string,
        public prenom: string,
        public dateNaissance: string,
        public email: string,
        public telephone: string
    ) {}
}
export interface DemandeRVFilterModel {
    specialite?: SpecialiteModel|'';
    statut?: StatutDemandeModel;
    page?: number;
    size?: number;
}
export interface DemandeListReponse{
    data: DemandeListRVModel[];
    totalPages: number;
    currentPage: number;
    totalItems: number;
    pages: number[];
    size: number;
}

