import { AlertCircle, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  userName: string;
  userRole: string;
}

export function ConfirmDialog({ open, onConfirm, onCancel, userName, userRole }: ConfirmDialogProps) {
  if (!open) return null;

  const handleConfirm = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onConfirm();
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onCancel();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel(e);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center animate-[fadeIn_200ms]"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm relative animate-[slideIn_200ms]">
        <button
          onClick={handleCancel}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10"
          aria-label="Cerrar"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="text-orange-600" size={24} />
          </div>
          <h2 className="text-base font-medium text-gray-900 mb-2">
            ¿Está seguro de desactivar a este usuario?
          </h2>
          <p className="text-sm text-gray-600">
            {userRole}
          </p>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={handleConfirm}
            className="px-8 py-2.5 text-sm font-medium text-white bg-green-500 rounded-lg hover:bg-green-600 active:bg-green-700 transition-colors min-w-[80px]"
          >
            Sí
          </button>
          <button
            onClick={handleCancel}
            className="px-8 py-2.5 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 active:bg-red-700 transition-colors min-w-[80px]"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
