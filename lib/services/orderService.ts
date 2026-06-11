import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  specialRequests?: string;
}

export interface Order {
  id?: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  deliveryType: 'delivery' | 'pickup' | 'dine-in';
  deliveryAddress?: string;
  tableNumber?: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentMethod: string;
  notes?: string;
  createdAt?: Timestamp;
  estimatedDeliveryTime?: number; // minutes
}

const ORDERS_COLLECTION = 'orders';

export const orderService = {
  // Get all orders
  async getAll(): Promise<Order[]> {
    try {
      const querySnapshot = await getDocs(collection(db, ORDERS_COLLECTION));
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  },

  // Get orders by user
  async getByUserId(userId: string): Promise<Order[]> {
    try {
      const q = query(
        collection(db, ORDERS_COLLECTION),
        where('userId', '==', userId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[];
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw error;
    }
  },

  // Create new order
  async create(order: Order): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
        ...order,
        createdAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  // Update order status
  async updateStatus(id: string, status: Order['status']): Promise<void> {
    try {
      await updateDoc(doc(db, ORDERS_COLLECTION, id), { status });
    } catch (error) {
      console.error('Error updating order status:', error);
      throw error;
    }
  },

  // Update payment status
  async updatePaymentStatus(
    id: string,
    paymentStatus: Order['paymentStatus']
  ): Promise<void> {
    try {
      await updateDoc(doc(db, ORDERS_COLLECTION, id), { paymentStatus });
    } catch (error) {
      console.error('Error updating payment status:', error);
      throw error;
    }
  },

  // Delete order
  async delete(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, ORDERS_COLLECTION, id));
    } catch (error) {
      console.error('Error deleting order:', error);
      throw error;
    }
  },
};
