import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Report an incident involving a student.
 */
export const reportIncident = mutation({
    args: {
        studentId: v.id("students"),
        reportedBy: v.id("users"), // Teacher
        date: v.string(),
        time: v.string(),
        description: v.string(),
        actionTaken: v.string(),
        photos: v.array(v.string()),
        severity: v.union(v.literal("minor"), v.literal("moderate"), v.literal("major")),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("incidents", {
            ...args,
            parentNotified: false,
        });
    },
});

/**
 * Get incidents for a specific student.
 */
export const getStudentIncidents = query({
    args: { studentId: v.id("students") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("incidents")
            .filter((q) => q.eq(q.field("studentId"), args.studentId))
            .collect();
    },
});

/**
 * Mark incident as parent notified.
 */
export const notifyParentOfIncident = mutation({
    args: { incidentId: v.id("incidents") },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.incidentId, { parentNotified: true });
    },
});
