import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Update stock level for a student's personal item.
 */
export const updateStock = mutation({
    args: {
        studentId: v.id("students"),
        itemName: v.string(),
        currentStock: v.number(),
        unit: v.string(),
        lowStockThreshold: v.number(),
        updatedBy: v.id("users"),
    },
    handler: async (ctx, args) => {
        const existing = await ctx.db
            .query("inventory")
            .withIndex("by_student", (q) => q.eq("studentId", args.studentId))
            .filter((q) => q.eq(q.field("itemName"), args.itemName))
            .first();

        const lastUpdated = new Date().toISOString();

        if (existing) {
            await ctx.db.patch(existing._id, {
                currentStock: args.currentStock,
                lowStockThreshold: args.lowStockThreshold,
                lastUpdated,
                updatedBy: args.updatedBy,
            });
            return existing._id;
        } else {
            return await ctx.db.insert("inventory", {
                ...args,
                lastUpdated,
            });
        }
    },
});

/**
 * Get inventory for a specific student.
 */
export const getStudentInventory = query({
    args: { studentId: v.id("students") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("inventory")
            .withIndex("by_student", (q) => q.eq("studentId", args.studentId))
            .collect();
    },
});

/**
 * Get items with low stock across all students (Admin view).
 */
export const getLowStockItems = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db
            .query("inventory")
            .collect()
            .then(items => items.filter(i => i.currentStock <= i.lowStockThreshold));
    },
});
