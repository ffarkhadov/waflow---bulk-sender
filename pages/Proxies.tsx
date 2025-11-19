import React from 'react';
import { Shield, Plus, Trash2, RotateCw } from 'lucide-react';
import { MOCK_PROXIES } from '../constants';
import { Badge } from '../components/ui/Badge';

const ProxiesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Управление прокси</h1>
          <p className="text-slate-500 mt-1">Безопасность соединений и распределение трафика.</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors">
          <Plus className="w-4 h-4 mr-2" />
          Добавить прокси
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 font-medium">
            <tr>
              <th className="px-6 py-3">Статус</th>
              <th className="px-6 py-3">IP Адрес</th>
              <th className="px-6 py-3">Порт</th>
              <th className="px-6 py-3">Тип</th>
              <th className="px-6 py-3">Пинг</th>
              <th className="px-6 py-3">Исп.</th>
              <th className="px-6 py-3 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_PROXIES.map((proxy) => (
              <tr key={proxy.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                   <Badge variant={proxy.status === 'active' ? 'success' : proxy.status === 'slow' ? 'warning' : 'danger'}>
                     {proxy.status.toUpperCase()}
                   </Badge>
                </td>
                <td className="px-6 py-4 font-mono text-slate-700">{proxy.ip}</td>
                <td className="px-6 py-4 font-mono text-slate-500">{proxy.port}</td>
                <td className="px-6 py-4 text-slate-600">{proxy.type}</td>
                <td className="px-6 py-4">
                  <span className={`font-medium ${proxy.latencyMs < 100 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {proxy.latencyMs} мс
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500">
                  {proxy.linkedNumbers} номеров
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button className="text-slate-400 hover:text-blue-600" title="Проверить соединение">
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button className="text-slate-400 hover:text-rose-600" title="Удалить">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProxiesPage;