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

export interface Reservation {
  id?: string;
  userId: string;
  customerName: string;
  email: string;
  phone: string;
  numberOfGuests: number;
  reservationDate: Timestamp;
  reservationType: 'dine-in' | 'delivery';
  specialRequests?: string;
  tableNumber?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt?: Timestamp;
}

const RESERVATIONS_COLLECTION = 'reservations';

export const reservationService = {
  // Get all reservations
  async getAll(): Promise<Reservation[]> {
    try {
      const querySnapshot = await getDocs(
        collection(db, RESERVATIONS_COLLECTION)
      );
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Reservation[];
    } catch (error) {
      console.error('Error fetching reservations:', error);
      throw error;
    }
  },

  // Get user reservations
  async getByUserId(userId: string): Promise<Reservation[]> {
    try {
      const q = query(
        collection(db, RESERVATIONS_COLLECTION),
        where('userId', '==', userId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Reservation[];
    } catch (error) {
      console.error('Error fetching user reservations:', error);
      throw error;
    }
  },

  // Create reservation
  async create(reservation: Reservation): Promise<string> {
    try {
      const docRef = await addDoc(
        collection(db, RESERVATIONS_COLLECTION),
        {
          ...reservation,
          createdAt: Timestamp.now(),
        }
      );
      return docRef.id;
    } catch (error) {
      console.error('Error creating reservation:', error);
      throw error;
    }
  },

  // Update reservation
  async update(id: string, reservation: Partial<Reservation>): Promise<void> {
    try {
      await updateDoc(doc(db, RESERVATIONS_COLLECTION, id), reservation);
    } catch (error) {
      console.error('Error updating reservation:', error);
      throw error;
    }
  },

  // Cancel reservation
  async cancel(id: string): Promise<void> {
    try {
      await updateDoc(doc(db, RESERVATIONS_COLLECTION, id), {
        status: 'cancelled',
      });
    } catch (error) {
      console.error('Error cancelling reservation:', error);
      throw error;
    }
  },

  // Delete reservation
  async delete(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, RESERVATIONS_COLLECTION, id));
    } catch (error) {
      console.error('Error deleting reservation:', error);
      throw error;
    }
  },
};
