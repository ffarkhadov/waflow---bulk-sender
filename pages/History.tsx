import React from 'react';
import { Calendar, CheckCircle, XCircle, Eye, Send } from 'lucide-react';
import { MOCK_CAMPAIGNS } from '../constants';
import { Badge } from '../components/ui/Badge';

const HistoryPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">История рассылок</h1>
        <p className="text-slate-500 mt-1">Отслеживайте эффективность ваших кампаний.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-slate-500 text-xs font-medium uppercase tracking-wider">Отправлено</div>
            <div className="mt-1 text-2xl font-bold text-slate-800">4,000</div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-slate-500 text-xs font-medium uppercase tracking-wider">Доставлено</div>
            <div className="mt-1 text-2xl font-bold text-emerald-600">92.5%</div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-slate-500 text-xs font-medium uppercase tracking-wider">Прочитано</div>
            <div className="mt-1 text-2xl font-bold text-blue-600">65%</div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="text-slate-500 text-xs font-medium uppercase tracking-wider">Ошибки</div>
            <div className="mt-1 text-2xl font-bold text-rose-600">1.2%</div>
         </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 font-medium">
            <tr>
              <th className="px-6 py-3">Кампания</th>
              <th className="px-6 py-3">Статус</th>
              <th className="px-6 py-3">Дата</th>
              <th className="px-6 py-3">Прогресс</th>
              <th className="px-6 py-3">Статистика</th>
              <th className="px-6 py-3 text-right">Действие</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_CAMPAIGNS.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-800">{campaign.name}</td>
                <td className="px-6 py-4">
                   <Badge variant={
                       campaign.status === 'completed' ? 'success' :
                       campaign.status === 'running' ? 'primary' :
                       campaign.status === 'failed' ? 'danger' : 'neutral'
                   }>
                     {campaign.status.toUpperCase()}
                   </Badge>
                </td>
                <td className="px-6 py-4 text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    {new Date(campaign.startDate).toLocaleDateString()}
                  </div>
                </td>
                <td className="px-6 py-4 w-48">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-slate-500">{Math.round((campaign.sent / campaign.total) * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full ${campaign.status === 'failed' ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${(campaign.sent / campaign.total) * 100}%` }} />
                    </div>
                </td>
                <td className="px-6 py-4">
                    <div className="flex gap-4 text-xs text-slate-500">
                        <div title="Delivered" className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-emerald-500" /> {campaign.delivered}</div>
                        <div title="Read" className="flex items-center gap-1"><Eye className="w-3 h-3 text-blue-500" /> {campaign.read}</div>
                        <div title="Failed" className="flex items-center gap-1"><XCircle className="w-3 h-3 text-rose-500" /> {campaign.total - campaign.sent}</div>
                    </div>
                </td>
                <td className="px-6 py-4 text-right">
                    <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">Лог</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryPage;