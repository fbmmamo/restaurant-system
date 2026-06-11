import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';

export interface MenuItem {
  id?: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
  preparationTime: number; // minutes
}

const MENU_COLLECTION = 'menu';

export const menuService = {
  // Get all menu items
  async getAll(): Promise<MenuItem[]> {
    try {
      const querySnapshot = await getDocs(collection(db, MENU_COLLECTION));
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as MenuItem[];
    } catch (error) {
      console.error('Error fetching menu items:', error);
      throw error;
    }
  },

  // Get menu items by category
  async getByCategory(category: string): Promise<MenuItem[]> {
    try {
      const q = query(
        collection(db, MENU_COLLECTION),
        where('category', '==', category)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as MenuItem[];
    } catch (error) {
      console.error('Error fetching menu items by category:', error);
      throw error;
    }
  },

  // Add menu item
  async add(item: MenuItem): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, MENU_COLLECTION), item);
      return docRef.id;
    } catch (error) {
      console.error('Error adding menu item:', error);
      throw error;
    }
  },

  // Update menu item
  async update(id: string, item: Partial<MenuItem>): Promise<void> {
    try {
      await updateDoc(doc(db, MENU_COLLECTION, id), item);
    } catch (error) {
      console.error('Error updating menu item:', error);
      throw error;
    }
  },

  // Delete menu item
  async delete(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, MENU_COLLECTION, id));
    } catch (error) {
      console.error('Error deleting menu item:', error);
      throw error;
    }
  },
};
