export type UserStatus = 'active' | 'inactive' | 'pending';
export type UserRole = 'Administrador TI' | 'Auditor Clínico';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
}
