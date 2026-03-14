export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  HOSPITAL_ADMIN: 'HOSPITAL_ADMIN',
  RECEPTIONIST: 'RECEPTIONIST',
  DOCTOR: 'DOCTOR',
  NURSE: 'NURSE',
  ACOUNT: 'ACOUNT',
  RADIO: 'RADIO',
  PHARMACY: 'PHARMACY',
  LAB: 'LAB',
  PATIENT: 'PATIENT',
};

// Maps specific roles to their dedicated folder paths
export const PANEL_ROUTES = {
  [ROLES.SUPER_ADMIN]: '/super-admin',
  [ROLES.HOSPITAL_ADMIN]: '/hospital-admin',
  [ROLES.RECEPTIONIST]: '/front-office',
  [ROLES.DOCTOR]: '/doctor',
  [ROLES.NURSE]: '/nurse',
  [ROLES.ACOUNT]: '/account',
  [ROLES.RADIO]: '/radio',
  [ROLES.PHARMACY]: '/pharmacy',
  [ROLES.LAB]: '/lab',
  [ROLES.PATIENT]: '/patient',
};