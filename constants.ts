import { PhoneNumber, ProxyData, ChatDialog, Campaign } from './types';

export const MOCK_NUMBERS: PhoneNumber[] = [
  { id: '1', number: '+1 (555) 010-9988', status: 'active', qualityScore: 'high', dailyLimitUsed: 120, dailyLimitMax: 500, tags: ['Main', 'Sales'] },
  { id: '2', number: '+1 (555) 012-3344', status: 'active', qualityScore: 'medium', dailyLimitUsed: 450, dailyLimitMax: 500, tags: ['Support'] },
  { id: '3', number: '+44 20 7123 4567', status: 'suspended', qualityScore: 'low', dailyLimitUsed: 10, dailyLimitMax: 100, tags: ['Risky'], note: 'Temporary block received' },
  { id: '4', number: '+1 (555) 999-8877', status: 'inactive', qualityScore: 'high', dailyLimitUsed: 0, dailyLimitMax: 500, tags: ['Reserve'] },
];

export const MOCK_PROXIES: ProxyData[] = [
  { id: '1', ip: '192.168.1.105', port: '8080', type: 'HTTP', status: 'active', latencyMs: 45, linkedNumbers: 2 },
  { id: '2', ip: '10.0.0.55', port: '1080', type: 'SOCKS5', status: 'slow', latencyMs: 890, linkedNumbers: 1 },
  { id: '3', ip: '172.16.0.1', port: '3128', type: 'HTTP', status: 'dead', latencyMs: 0, linkedNumbers: 0 },
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: 'c1', name: 'July Promo Blast', status: 'completed', total: 1500, sent: 1480, delivered: 1420, read: 890, replied: 45, startDate: '2023-10-25T10:00:00', senderNumberId: '1' },
  { id: 'c2', name: 'Webinar Invite', status: 'running', total: 500, sent: 230, delivered: 210, read: 45, replied: 2, startDate: '2023-10-27T14:30:00', senderNumberId: '2' },
  { id: 'c3', name: 'Cold Outreach V1', status: 'failed', total: 2000, sent: 50, delivered: 10, read: 0, replied: 0, startDate: '2023-10-20T09:00:00', senderNumberId: '3' },
];

export const MOCK_CHATS: ChatDialog[] = [
  {
    client: { id: 'u1', name: 'Alice Johnson', phoneNumber: '+1 234 567 890', unreadCount: 2, status: 'online', tags: ['Lead'] },
    lastMessage: { id: 'm1', text: 'Is the price negotiable?', timestamp: '10:45 AM', sender: 'client', status: 'delivered' },
    messages: [
      { id: 'm0', text: 'Hello! I saw your offer.', timestamp: '10:42 AM', sender: 'client', status: 'read' },
      { id: 'm01', text: 'Hi Alice! Yes, we have a special discount today.', timestamp: '10:44 AM', sender: 'me', status: 'read' },
      { id: 'm1', text: 'Is the price negotiable?', timestamp: '10:45 AM', sender: 'client', status: 'delivered' },
    ]
  },
  {
    client: { id: 'u2', name: 'Bob Smith', phoneNumber: '+1 987 654 321', unreadCount: 0, status: 'offline', tags: ['Customer'] },
    lastMessage: { id: 'm2', text: 'Thanks for the info!', timestamp: 'Yesterday', sender: 'client', status: 'read' },
    messages: [
      { id: 'm20', text: 'Your order has been shipped.', timestamp: 'Yesterday', sender: 'me', status: 'read' },
      { id: 'm21', text: 'Thanks for the info!', timestamp: 'Yesterday', sender: 'client', status: 'read' },
    ]
  },
    {
    client: { id: 'u3', name: 'Unknown User', phoneNumber: '+44 7700 900077', unreadCount: 0, status: 'offline', tags: [] },
    lastMessage: { id: 'm3', text: 'Who is this?', timestamp: 'Yesterday', sender: 'client', status: 'read' },
    messages: [
      { id: 'm30', text: 'Hello, check out our new catalog.', timestamp: 'Yesterday', sender: 'me', status: 'read' },
      { id: 'm31', text: 'Who is this?', timestamp: 'Yesterday', sender: 'client', status: 'read' },
    ]
  }
];
