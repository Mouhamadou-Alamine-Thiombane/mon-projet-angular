import { UserModel } from "../core/models/user.model";

export const MOCK_USERS : UserModel[] = [
    { 
        id: 1, 
        email: 'patient1@example.com', 
        password: 'patient123',
        fullName: 'Jean Dupont', 
        role: 'PATIENT' 
    },
    { 
        id: 2, 
        email: 'medecin1@example.com', 
        password: 'medecin123',
        fullName: 'Marie Martin', 
        role: 'MEDECIN' 
    },
    { 
        id: 3, 
        email: 'secretaire1@example.com', 
        password: 'secretaire123',
        fullName: 'Pierre Durand', 
        role: 'SECRETAIRE' 
    },
    { 
        id: 4, 
        email: 'admin1@example.com', 
        password: 'admin123',
        fullName: 'Sophie Bernard', 
        role: 'ADMIN'
    }
];