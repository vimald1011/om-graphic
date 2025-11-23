import { OrderItem } from './order-item.model';

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  deliveryAddress: {
    name: string;
    phone: string;
    address: string;
    pincode: string;
  };
  paymentType: string;
  status: string;
  createdAt: string;
}
