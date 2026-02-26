import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Generate monthly billing for a student.
 */
export const generateBilling = mutation({
    args: {
        studentId: v.id("students"),
        period: v.string(), // e.g. "2025-02"
        amount: v.number(),
    },
    handler: async (ctx, args) => {
        // Check if billing already exists for this period
        const existing = await ctx.db
            .query("billings")
            .withIndex("by_student_status", (q) => q.eq("studentId", args.studentId))
            .filter((q) => q.eq(q.field("period"), args.period))
            .first();

        if (existing) {
            throw new Error("Billing already exists for this period");
        }

        return await ctx.db.insert("billings", {
            ...args,
            status: "unpaid",
        });
    },
});

/**
 * Get billing history for a student.
 */
export const getStudentBillings = query({
    args: { studentId: v.id("students") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("billings")
            .withIndex("by_student_status", (q) => q.eq("studentId", args.studentId))
            .collect();
    },
});

/**
 * Update billing status (e.g., when paid via webhook).
 */
export const updateBillingStatus = mutation({
    args: {
        billingId: v.id("billings"),
        status: v.union(v.literal("unpaid"), v.literal("pending"), v.literal("paid")),
        paymentGatewayRef: v.optional(v.string()),
        receiptUrl: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const { billingId, ...updateFields } = args;
        const paidAt = args.status === "paid" ? new Date().toISOString() : undefined;
        await ctx.db.patch(billingId, {
            ...updateFields,
            paidAt: paidAt,
        });
    },
});
