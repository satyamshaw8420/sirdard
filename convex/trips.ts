import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create a new trip
export const createTrip = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const tripId = await ctx.db.insert("trips", {
      userId: args.userId,
      id: args.id,
      tripName: args.tripName,
      destination: args.destination,
      destinationOverview: args.destinationOverview,
      dailyItinerary: args.dailyItinerary,
      preferences: args.preferences,
      totalEstimatedCost: args.totalEstimatedCost,
      currency: args.currency,
      isBooked: args.isBooked,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return tripId;
  },
});

// Get all trips for a user
export const getTripsByUser = query({
  args: {
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("trips")
      .withIndex("by_user", q => q.eq("userId", args.userId))
      .collect();
  },
});

// Get a specific trip by ID
export const getTripById = query({
  args: {
    id: v.string(), // Changed from v.id("trips") to v.string()
  },
  handler: async (ctx, args) => {
    // Since we're using string IDs, we need to query differently
    const trips = await ctx.db.query("trips").collect();
    return trips.find(trip => trip.id === args.id) || null;
  },
});

// Update a trip
export const updateTrip = mutation({
  args: {
    id: v.string(), // Changed from v.id("trips") to v.string()
    tripName: v.optional(v.string()),
    destination: v.optional(v.string()),
    destinationOverview: v.optional(v.string()),
    dailyItinerary: v.optional(
      v.array(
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
      )
    ),
    preferences: v.optional(
      v.object({
        budget: v.number(),
        currency: v.string(),
        tripStyle: v.string(),
        interests: v.array(v.string()),
        accommodation: v.string(),
        transportation: v.string(),
        groupSize: v.string(),
        dietaryRestrictions: v.array(v.string()),
      })
    ),
    totalEstimatedCost: v.optional(v.number()),
    currency: v.optional(v.string()),
    isBooked: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    // Find the trip by ID
    const trips = await ctx.db.query("trips").collect();
    const trip = trips.find(t => t.id === args.id);
    
    if (trip) {
      const { id, ...updates } = args;
      if (Object.keys(updates).length > 0) {
        await ctx.db.patch(trip._id, { ...updates, updatedAt: Date.now() });
      }
    }
  },
});

// Delete a trip
export const deleteTrip = mutation({
  args: {
    id: v.string(), // Changed from v.id("trips") to v.string()
  },
  handler: async (ctx, args) => {
    // Find the trip by ID
    const trips = await ctx.db.query("trips").collect();
    const trip = trips.find(t => t.id === args.id);
    
    if (trip) {
      await ctx.db.delete(trip._id);
    }
  },
});