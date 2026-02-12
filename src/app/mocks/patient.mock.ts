import { PatientModel } from "../core/models/patient.model";
import { UserModel } from "../core/models/user.model";

export const MOCK_PATIENTS : PatientModel[] = [
    {
        id: 1,
        numero: 'P001',
        nom: 'Dupont',
        prenom: 'Jean',
        telephone: '+221 77 123 45 67',
        adresse: '123 Rue de Paris, 75000 Paris',
        antecedents: 'Diabète, Hypertension'
    },
    {
        id: 2,
        numero: 'P002',
        nom: 'Martin',
        prenom: 'Marie',
        telephone: '+221 77 987 65 43',
        adresse: '456 Avenue de Lyon, 69000 Lyon',
        antecedents: 'Asthme, Allergies'
    }, 
    {
        id: 3,
        numero: 'P003',
        nom: 'Durand',
        prenom: 'Paul',
        telephone: '+221 77 555 55 55',
        adresse: '789 Rue de Marseille, 13000 Marseille',
        antecedents: 'Arthrite, Rhumatisme'
    }
];