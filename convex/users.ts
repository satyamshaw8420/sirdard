import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create or update a user
export const upsertUser = mutation({
  args: {
    uid: v.string(),
    name: v.string(),
    email: v.string(),
    photoURL: v.optional(v.string()),
    emailVerified: v.boolean(),
    lastLogin: v.number(),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_email", q => q.eq("email", args.email))
      .unique();
      
    if (existingUser) {
      // Update existing user
      await ctx.db.patch(existingUser._id, {
        uid: args.uid,
        name: args.name,
        photoURL: args.photoURL,
        emailVerified: args.emailVerified,
        lastLogin: args.lastLogin,
      });
      return existingUser._id;
    } else {
      // Create new user
      const userId = await ctx.db.insert("users", {
        uid: args.uid,
        name: args.name,
        email: args.email,
        photoURL: args.photoURL,
        emailVerified: args.emailVerified,
        createdAt: Date.now(),
        lastLogin: args.lastLogin,
      });
      return userId;
    }
  },
});

// Get user by email
export const getUserByEmail = query({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("by_email", q => q.eq("email", args.email))
      .unique();
  },
});

// Get user by UID
export const getUserByUid = query({
  args: {
    uid: v.string(),
  },
  handler: async (ctx, args) => {
    const users = await ctx.db.query("users").collect();
    return users.find(user => user.uid === args.uid) || null;
  },
});