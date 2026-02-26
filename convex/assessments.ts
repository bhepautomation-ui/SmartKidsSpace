import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Submit an assessment for a specific indicator.
 */
export const submitAssessment = mutation({
    args: {
        studentId: v.id("students"),
        teacherId: v.id("users"),
        indicatorId: v.id("indicators"),
        date: v.string(), // ISO string date
        score: v.union(v.literal(1), v.literal(2), v.literal(3), v.literal(4)),
        notes: v.string(), // VTT output
        period: v.string(), // e.g. "2025-02"
    },
    handler: async (ctx, args) => {
        // Find if an assessment for this student, indicator and period already exists
        const existing = await ctx.db
            .query("assessments")
            .withIndex("by_student_period", (q) => q.eq("studentId", args.studentId).eq("period", args.period))
            .filter((q) => q.eq(q.field("indicatorId"), args.indicatorId))
            .first();

        if (existing) {
            await ctx.db.patch(existing._id, {
                ...args,
            });
            return existing._id;
        } else {
            return await ctx.db.insert("assessments", {
                ...args,
            });
        }
    },
});

/**
 * Get assessments for a student in a specific period.
 */
export const getAssessmentsByPeriod = query({
    args: { studentId: v.id("students"), period: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("assessments")
            .withIndex("by_student_period", (q) => q.eq("studentId", args.studentId).eq("period", args.period))
            .collect();
    },
});

/**
 * List all indicators for a specific age group.
 */
export const listIndicatorsByAgeGroup = query({
    args: { ageGroup: v.union(v.literal("1-2"), v.literal("2-4"), v.literal("4-6")) },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("indicators")
            .collect()
            .then(indicators => indicators.filter(ind => ind.ageGroups.includes(args.ageGroup)));
    },
});
