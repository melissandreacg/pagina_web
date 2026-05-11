import { Users, Settings } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 bg-[#0a1628] text-white flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-2xl font-bold">AuditChain</h1>
        <p className="text-sm text-gray-400 mt-1">Sistema de Auditoría</p>
      </div>

      <nav className="flex-1 p-4">
        <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
          <Users size={20} />
          <div className="text-left">
            <div className="text-xs text-gray-300">GESTIÓN DE</div>
            <div className="font-medium">USUARIOS</div>
          </div>
        </button>

        <div className="mt-8">
          <h3 className="px-4 text-sm font-medium text-gray-400 mb-2">RED BESU</h3>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
          <Settings size={20} />
          <span>Cuenta</span>
        </button>
      </div>
    </aside>
  );
}
