import { User, UserStatus, UserRole } from '../types/user';
import { UserRow } from './UserRow';
import { StatusBadge } from './StatusBadge';
import { FilterDropdown } from './FilterDropdown';

interface UsersTableProps {
  users: User[];
  totalUsers: number;
  roleFilter: string;
  statusFilter: UserStatus | 'all';
  onRoleFilterChange: (role: string) => void;
  onStatusFilterChange: (status: UserStatus | 'all') => void;
  onToggleUser: (userId: string, newStatus: UserStatus) => void;
  onRoleChange: (userId: string, newRole: UserRole) => void;
  onNewUser: () => void;
}

const roleOptions = [
  { value: 'all', label: 'Todos los roles' },
  { value: 'Administrador TI', label: 'Administrador TI' },
  { value: 'Auditor Clínico', label: 'Auditor Clínico' }
];

const statusOptions = [
  { value: 'all', label: 'Todos los estados' },
  { value: 'active', label: 'Activos' },
  { value: 'inactive', label: 'Inactivos' },
  { value: 'pending', label: 'Pendientes' }
];

export function UsersTable({
  users,
  totalUsers,
  roleFilter,
  statusFilter,
  onRoleFilterChange,
  onStatusFilterChange,
  onToggleUser,
  onRoleChange,
  onNewUser
}: UsersTableProps) {
  const filteredCount = users.length;
  const showingFilteredCount = filteredCount !== totalUsers;

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">
              {totalUsers} usuarios registrados
            </h2>
            {showingFilteredCount && (
              <p className="text-sm text-gray-600 mt-1">
                Mostrando {filteredCount} de {totalUsers} usuarios
              </p>
            )}
          </div>
          <button
            onClick={onNewUser}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            + Nuevo Usuario
          </button>
        </div>

        <div className="flex gap-4">
          <FilterDropdown
            value={roleFilter}
            onValueChange={onRoleFilterChange}
            options={roleOptions}
            placeholder="Todos los roles"
          />
          <FilterDropdown
            value={statusFilter}
            onValueChange={(value) => onStatusFilterChange(value as UserStatus | 'all')}
            options={statusOptions}
            placeholder="Todos los estados"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-gray-200">
            <tr className="bg-gray-50">
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Correo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Rol
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {users.length > 0 ? (
              users.map(user => (
                <UserRow
                  key={user.id}
                  user={user}
                  onToggle={onToggleUser}
                  onRoleChange={onRoleChange}
                />
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  No se encontraron usuarios con los filtros seleccionados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-200 flex gap-4 text-sm">
        <StatusBadge status="active" showIcon />
        <StatusBadge status="inactive" showIcon />
        <StatusBadge status="pending" showIcon />
      </div>
    </div>
  );
}
