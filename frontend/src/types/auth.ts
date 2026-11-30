export type LicenseType = 'A' | 'B' | 'C' | 'M' | 'E';

export type UserRole = 'STUDENT' | 'EXAMINER' | 'CENTER_ADMIN' | 'SUPER_ADMIN';

export interface UserProfile {
  id: string;
  targetLicense: LicenseType;
  streakDays: number;
  lastActivityDate: string | null;
  hearts: number;
  xpPoints: number;
  audioEnabled: boolean;
  municipality: string | null;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  cui: string | null;
  authProvider?: string;
  role: UserRole;
  isActive: boolean;
  tenantId: string | null;
  createdAt: string;
  updatedAt: string;
  profile: UserProfile | null;
}

export interface LicenseOption {
  code: LicenseType;
  label: string;
  description: string;
}

export const LICENSE_OPTIONS: LicenseOption[] = [
  { code: 'M', label: 'Motocicleta', description: 'Motos y motobicicletas' },
  { code: 'C', label: 'Particular', description: 'Automóviles y pickups' },
  { code: 'B', label: 'Carga liviana', description: 'Paneles y camiones livianos' },
  { code: 'A', label: 'Transporte pesado', description: 'Buses y transporte de carga' },
  { code: 'E', label: 'Maquinaria', description: 'Maquinaria agrícola e industrial' },
];

export const GUATEMALA_DEPARTMENTS: string[] = [
  'Guatemala',
  'Alta Verapaz',
  'Baja Verapaz',
  'Chimaltenango',
  'Chiquimula',
  'El Progreso',
  'Escuintla',
  'Huehuetenango',
  'Izabal',
  'Jalapa',
  'Jutiapa',
  'Petén',
  'Quetzaltenango',
  'Quiché',
  'Retalhuleu',
  'Sacatepéquez',
  'San Marcos',
  'Santa Rosa',
  'Sololá',
  'Suchitepéquez',
  'Totonicapán',
  'Zacapa',
];

