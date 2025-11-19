import React, { useState } from 'react';
import { Plus, Search, MoreVertical, AlertTriangle, CheckCircle, Ban } from 'lucide-react';
import { MOCK_NUMBERS } from '../constants';
import { Badge } from '../components/ui/Badge';
import { PhoneNumber } from '../types';

const NumbersPage: React.FC = () => {
  const [numbers, setNumbers] = useState<PhoneNumber[]>(MOCK_NUMBERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleStatus = (id: string) => {
    setNumbers(numbers.map(n => {
      if (n.id === id) {
        return { ...n, status: n.status === 'active' ? 'inactive' : 'active' };
      }
      return n;
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500';
      case 'inactive': return 'bg-slate-400';
      case 'suspended': return 'bg-amber-500';
      case 'banned': return 'bg-rose-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Номера WhatsApp</h1>
          <p className="text-slate-500 mt-1">Управление базой отправителей и мониторинг их статуса.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Добавить номер
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-slate-500 text-sm font-medium">Активные</div>
            <CheckCircle className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-800">{numbers.filter(n => n.status === 'active').length}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-slate-500 text-sm font-medium">Риск / Блок</div>
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-800">{numbers.filter(n => n.status === 'suspended').length}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-slate-500 text-sm font-medium">Забанены</div>
            <Ban className="w-5 h-5 text-rose-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-800">{numbers.filter(n => n.status === 'banned').length}</div>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Поиск номера или тега..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium">
              <tr>
                <th className="px-6 py-3">Статус</th>
                <th className="px-6 py-3">Номер</th>
                <th className="px-6 py-3">Лимит (сут)</th>
                <th className="px-6 py-3">Качество</th>
                <th className="px-6 py-3">Теги</th>
                <th className="px-6 py-3 text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {numbers.filter(n => n.number.includes(searchTerm) || n.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))).map((num) => (
                <tr key={num.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor(num.status)}`} />
                      <span className="capitalize text-slate-700">{num.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-800">{num.number}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full" 
                          style={{ width: `${(num.dailyLimitUsed / num.dailyLimitMax) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{num.dailyLimitUsed}/{num.dailyLimitMax}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={num.qualityScore === 'high' ? 'success' : num.qualityScore === 'medium' ? 'warning' : 'danger'}>
                      {num.qualityScore.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      {num.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded border border-slate-200">{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => toggleStatus(num.id)} className="text-slate-400 hover:text-emerald-600 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Mock Modal - Simplified for demo */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-lg font-bold mb-4">Добавить новый номер</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Номер телефона (например +7...)" className="w-full border p-2 rounded-lg" />
              <input type="text" placeholder="Теги (через запятую)" className="w-full border p-2 rounded-lg" />
              <div className="flex justify-end gap-2 mt-6">
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Отмена</button>
                <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Добавить</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NumbersPage;