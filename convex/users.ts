import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Core user management and role-based checks.
 */
export const getMe = query({
    args: { clerkId: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .first();
    },
});

export const syncUser = mutation({
    args: {
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        avatarUrl: v.optional(v.string()),
        role: v.union(v.literal("admin"), v.literal("teacher"), v.literal("parent")),
    },
    handler: async (ctx, args) => {
        const existing = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", args.clerkId))
            .first();

        if (existing) {
            await ctx.db.patch(existing._id, {
                name: args.name,
                email: args.email,
                avatarUrl: args.avatarUrl,
                role: args.role,
            });
            return existing._id;
        } else {
            return await ctx.db.insert("users", {
                ...args,
                isActive: true,
            });
        }
    },
});

export const listUsersByRole = query({
    args: { role: v.union(v.literal("admin"), v.literal("teacher"), v.literal("parent")) },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("users")
            .filter((q) => q.eq(q.field("role"), args.role))
            .collect();
    },
});
