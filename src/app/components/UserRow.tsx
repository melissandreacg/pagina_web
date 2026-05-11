import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import * as Switch from '@radix-ui/react-switch';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import { User, UserStatus, UserRole } from '../types/user';
import { StatusBadge } from './StatusBadge';
import { ConfirmDialog } from './ConfirmDialog';

interface UserRowProps {
  user: User;
  onToggle: (userId: string, newStatus: UserStatus) => void;
  onRoleChange: (userId: string, newRole: UserRole) => void;
}

const roleOptions: { value: UserRole; label: UserRole }[] = [
  { value: 'Administrador TI', label: 'Administrador TI' },
  { value: 'Auditor Clínico', label: 'Auditor Clínico' }
];

export function UserRow({ user, onToggle, onRoleChange }: UserRowProps) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>(user.role);
  const [originalRole, setOriginalRole] = useState<UserRole>(user.role);
  const [showSaveButton, setShowSaveButton] = useState(false);

  useEffect(() => {
    setCurrentRole(user.role);
    setOriginalRole(user.role);
  }, [user.role]);

  const isChecked = user.status === 'active';
  const isDisabled = false;

  const handleSwitchChange = (checked: boolean) => {
    if (!checked && (user.status === 'active' || user.status === 'pending')) {
      setShowConfirmDialog(true);
    } else if (checked && (user.status === 'inactive' || user.status === 'pending')) {
      onToggle(user.id, 'active');
    }
  };

  const handleConfirmDeactivate = () => {
    onToggle(user.id, 'inactive');
    setShowConfirmDialog(false);
  };

  const handleCancelDeactivate = () => {
    setShowConfirmDialog(false);
  };

  const handleRoleChange = (newRole: string) => {
    const role = newRole as UserRole;
    setCurrentRole(role);
    setShowSaveButton(role !== originalRole);
  };

  const handleSaveRole = () => {
    onRoleChange(user.id, currentRole);
    setOriginalRole(currentRole);
    setShowSaveButton(false);
  };

  const getAvatarColor = () => {
    switch (user.status) {
      case 'active':
        return 'bg-blue-600';
      case 'pending':
        return 'bg-orange-500';
      case 'inactive':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const isInactive = user.status === 'inactive';

  return (
    <>
      <tr className={`hover:bg-gray-50 transition-colors ${isInactive ? 'bg-gray-100' : ''}`}>
        <td className="px-6 py-4 whitespace-nowrap">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${getAvatarColor()}`}>
              {user.avatar}
            </div>
            <span className={`text-sm font-medium ${isInactive ? 'text-gray-500' : 'text-gray-900'}`}>{user.name}</span>
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <span className={`text-sm ${isInactive ? 'text-gray-500' : 'text-gray-600'}`}>{user.email}</span>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <div>
            <Select.Root value={currentRole} onValueChange={handleRoleChange}>
              <Select.Trigger className={`inline-flex items-center gap-2 text-sm hover:bg-gray-50 rounded px-2 py-1 -mx-2 transition-colors ${isInactive ? 'text-gray-500' : 'text-gray-900'}`}>
                <Select.Value>{currentRole}</Select.Value>
                <Select.Icon>
                  <ChevronDown size={16} className="text-gray-400" />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-50">
                  <Select.Viewport className="p-1">
                    {roleOptions.map((option) => (
                      <Select.Item
                        key={option.value}
                        value={option.value}
                        className="relative flex items-center gap-2 px-8 py-2 text-sm text-gray-900 rounded cursor-pointer select-none hover:bg-gray-100 focus:bg-gray-100 outline-none data-[state=checked]:bg-blue-50 data-[state=checked]:text-blue-600"
                      >
                        <Select.ItemIndicator className="absolute left-2">
                          <Check size={16} />
                        </Select.ItemIndicator>
                        <Select.ItemText>{option.label}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
            {showSaveButton && (
              <button
                onClick={handleSaveRole}
                className="text-green-600 text-xs font-medium mt-1 hover:text-green-700 cursor-pointer transition-colors"
              >
                Guardar
              </button>
            )}
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <StatusBadge status={user.status} showIcon />
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <Switch.Root
            checked={isChecked}
            onCheckedChange={handleSwitchChange}
            disabled={isDisabled}
            className="w-11 h-6 bg-gray-300 rounded-full relative data-[state=checked]:bg-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
          </Switch.Root>
        </td>
      </tr>

      {showConfirmDialog && createPortal(
        <ConfirmDialog
          open={showConfirmDialog}
          onConfirm={handleConfirmDeactivate}
          onCancel={handleCancelDeactivate}
          userName={user.name}
          userRole={currentRole}
        />,
        document.body
      )}
    </>
  );
}
