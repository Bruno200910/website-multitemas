export interface Theme {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  features: string[];
  monetization: string[];
  tools: string[];
  image: string;
  isPurchased?: boolean;
}

export interface User {
  id: string;
  email: string;
  purchasedThemes: string[];
}

export interface Purchase {
  id: string;
  userId: string;
  themeId: string;
  amount: number;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  paymentMethod: string;
}

export interface AdminStats {
  totalRevenue: number;
  totalSales: number;
  pendingWithdrawals: number;
  monthlyRevenue: number;
}