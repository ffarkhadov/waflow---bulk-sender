import React, { useState, useMemo } from 'react';
import { Send, Users, Shield, AlertOctagon, FileText } from 'lucide-react';
import { MOCK_NUMBERS, MOCK_PROXIES } from '../constants';
import { Badge } from '../components/ui/Badge';

const BroadcastPage: React.FC = () => {
  const [message, setMessage] = useState('');
  const [rawNumbers, setRawNumbers] = useState('');
  const [useProxy, setUseProxy] = useState(true);
  const [selectedProxyId, setSelectedProxyId] = useState<string>(MOCK_PROXIES[0].id);
  const [minDelay, setMinDelay] = useState(10);
  const [maxDelay, setMaxDelay] = useState(30);
  const [warmupMode, setWarmupMode] = useState(false);

  const parsedNumbers = useMemo(() => {
    if (!rawNumbers) return { valid: [], invalid: [], duplicates: 0 };
    
    // Split by newline, comma, semicolon, or space
    const list = rawNumbers.split(/[\n,;\s]+/).filter(s => s.length > 0);
    const unique = new Set(list);
    const duplicates = list.length - unique.size;
    
    const valid: string[] = [];
    const invalid: string[] = [];

    unique.forEach((num: string) => {
      // Basic regex for international numbers (allows +, spaces, dashes)
      if (/^\+?[0-9\s-]{7,15}$/.test(num)) {
        valid.push(num);
      } else {
        invalid.push(num);
      }
    });

    return { valid, invalid, duplicates };
  }, [rawNumbers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Кампания запущена на ${parsedNumbers.valid.length} номеров!`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-4rem)] overflow-hidden">
      {/* Left Side: Configuration */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-6 pb-20">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Новая рассылка</h1>
          <p className="text-slate-500 mt-1">Настройка сообщения и параметров безопасности.</p>
        </div>

        <div className="space-y-6">
          {/* Message Input */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-medium text-slate-700 mb-2">Текст сообщения</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
              placeholder="Привет {name}, у нас есть специальное предложение для тебя..."
            />
            <div className="mt-2 flex justify-between text-xs text-slate-400">
              <span>Поддерживает Spintax: {`{Привет|Здравствуй}`}</span>
              <span>{message.length} символов</span>
            </div>
          </div>

          {/* Numbers Input */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-700">Получатели</label>
              <button className="text-emerald-600 text-sm font-medium hover:text-emerald-700 flex items-center">
                <FileText className="w-3 h-3 mr-1" /> Импорт из CSV
              </button>
            </div>
            <textarea
              value={rawNumbers}
              onChange={(e) => setRawNumbers(e.target.value)}
              className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 font-mono text-sm"
              placeholder="+79000000000&#10;+79000000001"
            />
            <div className="mt-3 flex gap-3">
              <Badge variant="success">{parsedNumbers.valid.length} Валидные</Badge>
              <Badge variant="danger">{parsedNumbers.invalid.length} Невалидные</Badge>
              <Badge variant="warning">{parsedNumbers.duplicates} Дубли</Badge>
            </div>
          </div>

          {/* Anti-Ban Settings */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-slate-800">Защита от блокировки (Антибан)</h3>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Мин. задержка (сек)</label>
                  <input 
                    type="number" 
                    value={minDelay} 
                    onChange={(e) => setMinDelay(parseInt(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg p-2" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Макс. задержка (сек)</label>
                  <input 
                    type="number" 
                    value={maxDelay} 
                    onChange={(e) => setMaxDelay(parseInt(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg p-2" 
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <input 
                  type="checkbox" 
                  checked={warmupMode}
                  onChange={(e) => setWarmupMode(e.target.checked)}
                  id="warmup"
                  className="mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <div>
                  <label htmlFor="warmup" className="block text-sm font-medium text-slate-900">Режим прогрева</label>
                  <p className="text-xs text-slate-500">Постепенно увеличивает объем отправки. Рекомендуется для новых номеров.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <input 
                  type="checkbox" 
                  checked={useProxy}
                  onChange={(e) => setUseProxy(e.target.checked)}
                  id="proxy"
                  className="mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <div className="w-full">
                  <label htmlFor="proxy" className="block text-sm font-medium text-slate-900">Использовать прокси</label>
                  {useProxy && (
                    <select 
                      className="mt-2 w-full text-sm border-slate-300 rounded-md shadow-sm p-2"
                      value={selectedProxyId}
                      onChange={(e) => setSelectedProxyId(e.target.value)}
                    >
                      {MOCK_PROXIES.map(p => (
                        <option key={p.id} value={p.id}>{p.ip}:{p.port} ({p.type}) - {p.latencyMs}ms</option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Summary & Actions */}
      <div className="w-full lg:w-80 shrink-0">
        <div className="bg-white rounded-xl border border-slate-200 shadow-lg sticky top-6">
          <div className="p-4 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Сводка кампании</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Всего получателей</span>
              <span className="font-medium">{parsedNumbers.valid.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Примерное время</span>
              <span className="font-medium">~{Math.ceil(parsedNumbers.valid.length * ((minDelay + maxDelay)/2) / 60)} мин</span>
            </div>
             <div className="flex justify-between text-sm">
              <span className="text-slate-500">Активные номера</span>
              <span className="font-medium text-emerald-600">{MOCK_NUMBERS.filter(n => n.status === 'active').length}</span>
            </div>
            
            <hr className="border-slate-100" />
            
            <div className="bg-amber-50 p-3 rounded-lg border border-amber-100 flex gap-2">
              <AlertOctagon className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700">
                Убедитесь, что ваше сообщение соответствует правилам WhatsApp во избежание блокировок.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
               <button className="w-full py-2 px-3 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">
                Черновик
              </button>
              <button 
                onClick={handleSubmit}
                disabled={parsedNumbers.valid.length === 0}
                className="w-full py-2 px-3 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Send className="w-4 h-4 mr-2" /> Запустить
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BroadcastPage;