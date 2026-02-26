import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Log an audit trail entry. This is critical for accountability.
 */
export const logAction = mutation({
    args: {
        userId: v.id("users"),
        action: v.string(),
        entity: v.string(),
        entityId: v.string(),
        details: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("audit_logs", {
            ...args,
            timestamp: new Date().toISOString(),
        });
    },
});

/**
 * Fetch audit logs for a specific entity (e.g. tracking changes on a student's medical record).
 * Only accessible by Admins (verified in higher level or here).
 */
export const getEntityAuditLogs = query({
    args: { entity: v.string(), entityId: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("audit_logs")
            .withIndex("by_entity", (q) =>
                q.eq("entity", args.entity).eq("entityId", args.entityId)
            )
            .order("desc")
            .collect();
    },
});
