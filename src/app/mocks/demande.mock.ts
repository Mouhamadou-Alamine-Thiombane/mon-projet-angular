import { DemandeListRVModel } from "../features/private/models/demande.model";

export const MOCK_DEMANDES: DemandeListRVModel[] = [
    { id: 1, dateDemande: '2026-01-28', heure: '10:00', statut: 'En attente', specialite: 'Cardiologie' },
        { id: 2, dateDemande: '2026-01-15', heure: '14:00', statut: 'Acceptée', specialite: 'Dermatologie' },
        { id: 3, dateDemande: '2026-01-10', heure: '16:00', statut: 'Refusée', specialite: 'Pédiatrie' },
        { id: 4, dateDemande: '2026-01-05', heure: '15:30', statut: 'Acceptée', specialite: 'Ophtalmologie' },
        { id: 5, dateDemande: '2026-02-02', heure: '09:00', statut: 'En attente', specialite: 'Cardiologie' },
        { id: 6, dateDemande: '2026-02-10', heure: '11:30', statut: 'Refusée', specialite: 'Dermatologie' },
        { id: 7, dateDemande: '2026-02-15', heure: '13:00', statut: 'Acceptée', specialite: 'Pédiatrie' },
        { id: 8, dateDemande: '2026-02-20', heure: '10:30', statut: 'En attente', specialite: 'Ophtalmologie' }
  
];