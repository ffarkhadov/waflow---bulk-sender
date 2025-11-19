import React, { useState } from 'react';
import { Search, MoreVertical, Paperclip, Smile, Mic, Send, Check, CheckCheck } from 'lucide-react';
import { MOCK_CHATS } from '../constants';
import { ChatDialog } from '../types';

const ClientsPage: React.FC = () => {
  const [activeChatId, setActiveChatId] = useState<string | null>(MOCK_CHATS[0].client.id);
  const [messageInput, setMessageInput] = useState('');

  const activeDialog = MOCK_CHATS.find(c => c.client.id === activeChatId);

  return (
    <div className="flex h-[calc(100vh-4rem)] -m-6 bg-slate-100 overflow-hidden border-t border-slate-200">
      {/* Left Sidebar: Chat List */}
      <div className="w-full md:w-80 lg:w-96 bg-white border-r border-slate-200 flex flex-col">
        {/* Header */}
        <div className="bg-slate-50 h-16 px-4 flex items-center justify-between border-b border-slate-200 shrink-0">
          <div className="font-bold text-slate-700 text-lg">Чаты</div>
          <div className="flex gap-2 text-slate-500">
            <button className="p-2 hover:bg-slate-200 rounded-full"><MoreVertical className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Search */}
        <div className="p-3 border-b border-slate-100 bg-white">
          <div className="relative bg-slate-100 rounded-lg px-4 py-2 flex items-center">
            <Search className="w-4 h-4 text-slate-400 mr-3" />
            <input 
              type="text" 
              placeholder="Поиск или новый чат" 
              className="bg-transparent w-full text-sm focus:outline-none text-slate-700 placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto">
          {MOCK_CHATS.map((chat) => (
            <div 
              key={chat.client.id}
              onClick={() => setActiveChatId(chat.client.id)}
              className={`flex items-center p-3 cursor-pointer transition-colors border-b border-slate-50 ${activeChatId === chat.client.id ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
            >
              <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-bold text-lg mr-3 shrink-0">
                {chat.client.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-medium text-slate-800 truncate">{chat.client.name}</h3>
                  <span className="text-xs text-slate-400 shrink-0">{chat.lastMessage.timestamp}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-500 truncate pr-2">{chat.lastMessage.sender === 'me' && <span className="mr-1">✓</span>}{chat.lastMessage.text}</p>
                  {chat.client.unreadCount > 0 && (
                    <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center">
                      {chat.client.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side: Chat Window */}
      <div className={`flex-1 bg-[#efeae2] flex flex-col ${activeChatId ? 'block' : 'hidden md:flex'}`}>
        {activeDialog ? (
          <>
            {/* Chat Header */}
            <div className="h-16 bg-slate-50 border-b border-slate-200 flex items-center px-4 justify-between shrink-0">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-bold mr-3">
                  {activeDialog.client.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">{activeDialog.client.name}</h3>
                  <p className="text-xs text-slate-500">{activeDialog.client.phoneNumber}</p>
                </div>
              </div>
              <div className="flex gap-4 text-slate-500">
                <Search className="w-5 h-5 cursor-pointer hover:text-slate-700" />
                <MoreVertical className="w-5 h-5 cursor-pointer hover:text-slate-700" />
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat">
              {activeDialog.messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] rounded-lg px-3 py-1.5 shadow-sm text-sm relative group ${
                    msg.sender === 'me' ? 'bg-[#d9fdd3] rounded-tr-none' : 'bg-white rounded-tl-none'
                  }`}>
                    <p className="text-slate-800 pb-4">{msg.text}</p>
                    <div className="absolute bottom-1 right-2 flex items-center gap-1">
                      <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                      {msg.sender === 'me' && (
                         msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-blue-500" /> : <Check className="w-3 h-3 text-slate-400" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area - Improved Visibility */}
            <div className="min-h-[72px] bg-[#f0f2f5] px-4 py-3 flex items-center gap-3 shrink-0 border-t border-slate-300">
              <div className="flex gap-3 text-slate-500">
                <Smile className="w-6 h-6 cursor-pointer hover:text-slate-700 transition-colors" />
                <Paperclip className="w-6 h-6 cursor-pointer hover:text-slate-700 transition-colors" />
              </div>
              <input 
                type="text" 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Введите сообщение..."
                className="flex-1 bg-white border border-slate-300 focus:border-emerald-500 rounded-lg px-4 py-3 focus:outline-none text-slate-800 placeholder:text-slate-400 shadow-sm text-sm"
                onKeyDown={(e) => {
                  if(e.key === 'Enter') setMessageInput('')
                }}
              />
              <div className="text-slate-500">
                {messageInput ? (
                   <button className="p-2 text-white bg-emerald-600 hover:bg-emerald-700 rounded-full transition-colors shadow-sm"><Send className="w-5 h-5" /></button>
                ) : (
                   <Mic className="w-6 h-6 cursor-pointer hover:text-slate-700 transition-colors" />
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 border-l border-slate-200 bg-slate-50">
             <div className="w-32 h-32 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-16 h-16 opacity-20" alt="Logo" />
             </div>
             <h2 className="text-xl font-medium text-slate-600">WaFlow Web</h2>
             <p className="mt-2">Выберите чат для начала общения</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientsPage;