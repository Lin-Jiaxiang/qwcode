// CRM平台类型定义

// 客户类型
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: 'active' | 'inactive' | 'lead';
  source: string;
  createdAt: string;
  updatedAt: string;
  address?: string;
  notes?: string;
}

// 潜在客户类型
export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: 'new' | 'contacted' | 'qualified' | 'unqualified' | 'converted';
  source: 'website' | 'referral' | 'advertising' | 'social' | 'other';
  assignedTo: string;
  createdAt: string;
  updatedAt: string;
  lastContact: string;
  nextFollowUp?: string;
  notes?: string;
}

// 交易类型
export interface Deal {
  id: string;
  title: string;
  customerId: string;
  customerName: string;
  value: number;
  currency: string;
  stage: 'prospecting' | 'qualification' | 'needs analysis' | 'proposal' | 'negotiation' | 'closed won' | 'closed lost';
  probability: number; // 成交概率百分比
  expectedCloseDate: string;
  actualCloseDate?: string;
  owner: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

// 报表类型
export interface Report {
  id: string;
  title: string;
  type: 'sales' | 'customer' | 'lead' | 'deal';
  description: string;
  createdAt: string;
  updatedAt: string;
  data: any;
}

// 用户类型
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'sales' | 'support';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// 分页响应类型
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}