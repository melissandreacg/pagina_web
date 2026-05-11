import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface SuccessMessageProps {
  onClose: () => void;
}

export function SuccessMessage({ onClose }: SuccessMessageProps) {
  const handleClose = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
      <div className="bg-white rounded-2xl border-2 border-gray-300 shadow-2xl w-full max-w-sm p-8 relative pointer-events-auto animate-[slideIn_200ms]">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-700 hover:text-gray-900 transition-colors z-10"
          aria-label="Cerrar"
        >
          <X size={24} strokeWidth={2} />
        </button>

        <div className="text-center pr-6">
          <p className="text-base text-gray-900 leading-relaxed">
            Usuario creado correctamente. Se ha enviado un correo de activación
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}
