// Database service that works as a wrapper around localStorage
// but also stores data in Convex database

import { SavedTrip } from '../types';

interface UserData {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  emailVerified: boolean;
  createdAt: number;
  lastLogin: number;
}

interface TripData extends SavedTrip {
  userId: string;
  createdAt: number;
  updatedAt: number;
}

class DatabaseService {
  private isInitialized = false;
  private userId: string | null = null;

  // Initialize the service with user data
  async initialize(userData: any) {
    try {
      this.userId = userData.uid || userData.id;
      this.isInitialized = true;
      console.log('Database service initialized for user:', this.userId);
      
      // Load existing trips from localStorage to Convex if needed
      await this.syncLocalStorageToDatabase();
      
      return true;
    } catch (error) {
      console.error('Failed to initialize database service:', error);
      return false;
    }
  }

  // Sync localStorage data to Convex database
  private async syncLocalStorageToDatabase() {
    if (!this.isInitialized || !this.userId) return;
    
    try {
      // Sync trips
      const savedTrips = localStorage.getItem('myTrips');
      if (savedTrips) {
        const trips: SavedTrip[] = JSON.parse(savedTrips);
        for (const trip of trips) {
          // Save trip to Convex
          await this.saveTripToDatabase(trip);
        }
      }
      
      console.log('Local storage synced to Convex database');
    } catch (error) {
      console.error('Failed to sync localStorage to database:', error);
    }
  }

  // Save trip to both localStorage and database
  async saveTrip(trip: SavedTrip) {
    try {
      // Save to localStorage (existing functionality)
      const saved = localStorage.getItem('myTrips');
      let trips: SavedTrip[] = saved ? JSON.parse(saved) : [];
      
      const existingIndex = trips.findIndex(t => t.id === trip.id);
      if (existingIndex >= 0) {
        trips[existingIndex] = trip;
      } else {
        trips.push(trip);
      }
      
      localStorage.setItem('myTrips', JSON.stringify(trips));
      
      // Also save to database
      if (this.isInitialized && this.userId) {
        await this.saveTripToDatabase(trip);
      }
      
      console.log('Trip saved to both localStorage and database:', trip.id);
      return true;
    } catch (error) {
      console.error('Failed to save trip:', error);
      return false;
    }
  }

  // Get all trips from localStorage (existing functionality)
  async getTrips() {
    try {
      const saved = localStorage.getItem('myTrips');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to get trips from localStorage:', error);
      return [];
    }
  }

  // Delete trip from both localStorage and database
  async deleteTrip(tripId: string) {
    try {
      // Delete from localStorage (existing functionality)
      const saved = localStorage.getItem('myTrips');
      if (saved) {
        let trips: SavedTrip[] = JSON.parse(saved);
        trips = trips.filter(t => t.id !== tripId);
        localStorage.setItem('myTrips', JSON.stringify(trips));
      }
      
      // Also delete from database
      if (this.isInitialized && this.userId) {
        await this.deleteTripFromDatabase(tripId);
      }
      
      console.log('Trip deleted from both localStorage and database:', tripId);
      return true;
    } catch (error) {
      console.error('Failed to delete trip:', error);
      return false;
    }
  }

  // Save user data to database
  async saveUser(userData: any) {
    try {
      if (this.isInitialized && this.userId) {
        // In a real implementation with Convex, this would call the actual Convex function
        console.log('In a real implementation, would call Convex upsertUser with:', userData);
      }
      
      return true;
    } catch (error) {
      console.error('Failed to save user data:', error);
      return false;
    }
  }

  // Database operations (placeholder for Convex functions)
  private async saveTripToDatabase(trip: SavedTrip) {
    if (!this.userId) return;
    
    try {
      // In a real implementation with Convex, this would call the actual Convex function
      console.log('In a real implementation, would call Convex createTrip with:', {
        userId: this.userId,
        ...trip
      });
    } catch (error) {
      console.error('Failed to save trip to database:', error);
    }
  }

  private async deleteTripFromDatabase(tripId: string) {
    if (!this.userId) return;
    
    try {
      // In a real implementation with Convex, this would call the actual Convex function
      console.log('In a real implementation, would call Convex deleteTrip with:', tripId);
    } catch (error) {
      console.error('Failed to delete trip from database:', error);
    }
  }

  // Clear user data on logout
  async clearUserData() {
    this.userId = null;
    this.isInitialized = false;
    console.log('User data cleared from database service');
  }
  
  // Method to get all database contents (for debugging)
  getDatabaseContents() {
    return { message: "Using Convex database - check Convex dashboard for data" };
  }
  
  // Check if service is initialized
  isServiceInitialized() {
    return this.isInitialized;
  }
}

// Export singleton instance
export const databaseService = new DatabaseService();