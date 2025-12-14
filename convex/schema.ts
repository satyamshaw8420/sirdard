import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Users table
  users: defineTable({
    uid: v.string(),
    name: v.string(),
    email: v.string(),
    photoURL: v.optional(v.string()),
    emailVerified: v.boolean(),
    createdAt: v.number(),
    lastLogin: v.number(),
  }).index("by_email", ["email"]),
  
  // Trips table
  trips: defineTable({
    userId: v.string(),
    id: v.string(),
    tripName: v.string(),
    destination: v.string(),
    destinationOverview: v.string(),
    dailyItinerary: v.array(
      v.object({
        day: v.number(),
        date: v.string(),
        activities: v.array(
          v.object({
            time: v.string(),
            title: v.string(),
            description: v.string(),
            location: v.optional(v.string()),
            duration: v.string(),
            cost: v.number(),
          })
        )
      })
    ),
    preferences: v.object({
      budget: v.number(),
      currency: v.string(),
      tripStyle: v.string(),
      interests: v.array(v.string()),
      accommodation: v.string(),
      transportation: v.string(),
      groupSize: v.string(),
      dietaryRestrictions: v.array(v.string()),
    }),
    totalEstimatedCost: v.number(),
    currency: v.string(),
    isBooked: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_user", ["userId"]),
});