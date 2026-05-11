import { useState } from 'react';
import { X } from 'lucide-react';
import * as Select from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';
import { User, UserRole } from '../types/user';

interface NewUserFormProps {
  onClose: () => void;
  onAddUser: (user: Omit<User, 'id' | 'status'>) => void;
  existingEmails: string[];
}

interface FormData {
  name: string;
  email: string;
  password: string;
  role: UserRole | '';
}

interface FormErrors {
  name: boolean;
  email: boolean;
  emailInvalid: boolean;
  emailDuplicate: boolean;
  password: boolean;
  role: boolean;
}

const roleOptions: { value: UserRole; label: UserRole }[] = [
  { value: 'Administrador TI', label: 'Administrador TI' },
  { value: 'Auditor Clínico', label: 'Auditor Clínico' }
];

export function NewUserForm({ onClose, onAddUser, existingEmails }: NewUserFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    role: ''
  });

  const [errors, setErrors] = useState<FormErrors>({
    name: false,
    email: false,
    emailInvalid: false,
    emailDuplicate: false,
    password: false,
    role: false
  });

  const validateEmail = (email: string): boolean => {
    if (!email) return false;
    const emailLower = email.toLowerCase();
    return emailLower.endsWith('@gmail.com') || emailLower.endsWith('@hotmail.com');
  };

  const isEmailDuplicate = (email: string): boolean => {
    return existingEmails.some(existingEmail =>
      existingEmail.toLowerCase() === email.toLowerCase()
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailTrimmed = formData.email.trim();
    const isEmailValid = validateEmail(emailTrimmed);
    const isDuplicate = isEmailDuplicate(emailTrimmed);

    const newErrors: FormErrors = {
      name: !formData.name.trim(),
      email: !emailTrimmed,
      emailInvalid: emailTrimmed && !isEmailValid ? true : false,
      emailDuplicate: emailTrimmed && isEmailValid && isDuplicate ? true : false,
      password: !formData.password.trim(),
      role: !formData.role
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(error => error);

    if (!hasErrors) {
      const avatar = formData.name.trim()[0].toUpperCase();
      onAddUser({
        name: formData.name.trim(),
        email: emailTrimmed,
        role: formData.role as UserRole,
        avatar
      });
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>

          <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Formulario de Registro
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  setErrors({ ...errors, name: false });
                }}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.name ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ingrese el nombre"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">*Campo obligatorio</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  setErrors({ ...errors, email: false, emailInvalid: false, emailDuplicate: false });
                }}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.email || errors.emailInvalid || errors.emailDuplicate ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="usuario@gmail.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">*Campo obligatorio</p>
              )}
              {errors.emailInvalid && !errors.email && (
                <p className="text-red-500 text-xs mt-1">*Correo inválido</p>
              )}
              {errors.emailDuplicate && !errors.email && !errors.emailInvalid && (
                <p className="text-red-500 text-xs mt-1">Ya existe un usuario con ese correo</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña temporal
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setErrors({ ...errors, password: false });
                }}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.password ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Ingrese contraseña temporal"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">*Campo obligatorio</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rol
              </label>
              <Select.Root
                value={formData.role}
                onValueChange={(value) => {
                  setFormData({ ...formData, role: value as UserRole });
                  setErrors({ ...errors, role: false });
                }}
              >
                <Select.Trigger
                  className={`w-full inline-flex items-center justify-between gap-2 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.role ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <Select.Value placeholder="Seleccione un rol">
                    {formData.role || 'Seleccione un rol'}
                  </Select.Value>
                  <Select.Icon>
                    <ChevronDown size={16} className="text-gray-500" />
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
              {errors.role && (
                <p className="text-red-500 text-xs mt-1">*Campo obligatorio</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 text-white py-2.5 rounded-lg font-medium hover:bg-green-600 active:bg-green-700 transition-colors mt-6"
            >
              REGISTRAR
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
