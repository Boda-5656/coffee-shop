export interface Order {
  id: string;
  orderNumber: number;
  customerName: string;
  phone: string;
  branch: string;
  orderType: 'dine-in' | 'takeaway';
  tableNumber?: string;
  paymentMethod: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }>;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  createdAt: string;
  assignedStaffId?: number;
  assignedStaffName?: string;
  preparedAt?: string;
  completedAt?: string;
}
