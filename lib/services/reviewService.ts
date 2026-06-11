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

export interface Review {
  id?: string;
  orderId: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  menuItemId?: string;
  createdAt?: Timestamp;
  helpful?: number; // count of helpful votes
}

const REVIEWS_COLLECTION = 'reviews';

export const reviewService = {
  // Get all reviews
  async getAll(): Promise<Review[]> {
    try {
      const querySnapshot = await getDocs(collection(db, REVIEWS_COLLECTION));
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Review[];
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw error;
    }
  },

  // Get reviews for a menu item
  async getByMenuItem(menuItemId: string): Promise<Review[]> {
    try {
      const q = query(
        collection(db, REVIEWS_COLLECTION),
        where('menuItemId', '==', menuItemId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Review[];
    } catch (error) {
      console.error('Error fetching menu item reviews:', error);
      throw error;
    }
  },

  // Get reviews by user
  async getByUserId(userId: string): Promise<Review[]> {
    try {
      const q = query(
        collection(db, REVIEWS_COLLECTION),
        where('userId', '==', userId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Review[];
    } catch (error) {
      console.error('Error fetching user reviews:', error);
      throw error;
    }
  },

  // Add review
  async add(review: Review): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, REVIEWS_COLLECTION), {
        ...review,
        createdAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  },

  // Update review
  async update(id: string, review: Partial<Review>): Promise<void> {
    try {
      await updateDoc(doc(db, REVIEWS_COLLECTION, id), review);
    } catch (error) {
      console.error('Error updating review:', error);
      throw error;
    }
  },

  // Delete review
  async delete(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, REVIEWS_COLLECTION, id));
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  },

  // Mark review as helpful
  async markHelpful(id: string): Promise<void> {
    try {
      const docRef = doc(db, REVIEWS_COLLECTION, id);
      const review = await getDocs(
        query(collection(db, REVIEWS_COLLECTION), where('id', '==', id))
      );
      const current = review.docs[0]?.data().helpful || 0;
      await updateDoc(docRef, { helpful: current + 1 });
    } catch (error) {
      console.error('Error marking review helpful:', error);
      throw error;
    }
  },
};
