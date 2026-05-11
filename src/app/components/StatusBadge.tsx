import { Check } from 'lucide-react';
import { UserStatus } from '../types/user';

interface StatusBadgeProps {
  status: UserStatus;
  showIcon?: boolean;
}

export function StatusBadge({ status, showIcon = false }: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case 'active':
        return {
          container: 'bg-green-100 text-green-800',
          text: 'Activo',
          showCheck: true
        };
      case 'inactive':
        return {
          container: 'bg-gray-100 text-gray-600',
          text: 'Inactivo',
          showCheck: false
        };
      case 'pending':
        return {
          container: 'bg-orange-100 text-orange-700',
          text: 'Pendiente',
          showCheck: false
        };
      default:
        return {
          container: 'bg-gray-100 text-gray-600',
          text: 'Desconocido',
          showCheck: false
        };
    }
  };

  const styles = getStatusStyles();

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${styles.container}`}>
      {showIcon && styles.showCheck && (
        <Check size={14} strokeWidth={2.5} />
      )}
      {styles.text}
    </span>
  );
}
