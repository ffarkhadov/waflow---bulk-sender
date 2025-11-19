export interface PhoneNumber {
  id: string;
  number: string;
  status: 'active' | 'inactive' | 'banned' | 'suspended';
  qualityScore: 'high' | 'medium' | 'low';
  dailyLimitUsed: number;
  dailyLimitMax: number;
  tags: string[];
  note?: string;
}

export interface ProxyData {
  id: string;
  ip: string;
  port: string;
  type: 'HTTP' | 'SOCKS5';
  username?: string;
  status: 'active' | 'dead' | 'slow';
  latencyMs: number;
  linkedNumbers: number;
}

export interface Client {
  id: string;
  name: string;
  phoneNumber: string;
  avatarUrl?: string;
  unreadCount: number;
  tags: string[];
  status: 'online' | 'offline';
  lastSeen?: string;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  sender: 'me' | 'client';
  status: 'sent' | 'delivered' | 'read';
}

export interface ChatDialog {
  client: Client;
  messages: Message[];
  lastMessage: Message;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'running' | 'completed' | 'paused' | 'failed';
  total: number;
  sent: number;
  delivered: number;
  read: number;
  replied: number;
  startDate: string;
  senderNumberId: string;
}

export interface BroadcastConfig {
  message: string;
  numbers: string[];
  proxyId: string | null;
  senderIds: string[];
  delayMin: number;
  delayMax: number;
  warmupMode: boolean;
  hourlyLimit: number;
}
