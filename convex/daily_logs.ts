import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addDailyLog = mutation({
    args: {
        studentId: v.id("students"),
        teacherId: v.id("users"),
        date: v.string(), // ISO string date
        meals: v.array(
            v.object({
                time: v.string(),
                menu: v.string(),
                portion: v.union(v.literal("habis"), v.literal("sebagian"), v.literal("tidak mau")),
            })
        ),
        sleepStart: v.optional(v.string()),
        sleepEnd: v.optional(v.string()),
        toiletCount: v.number(),
        activities: v.array(v.string()),
        mood: v.union(v.literal("happy"), v.literal("neutral"), v.literal("cranky")),
        notes: v.string(),
    },
    handler: async (ctx, args) => {
        // Find if a log for this student and date already exists
        const existing = await ctx.db
            .query("daily_logs")
            .withIndex("by_student_date", (q) => q.eq("studentId", args.studentId).eq("date", args.date))
            .first();

        if (existing) {
            // Update existing log
            await ctx.db.patch(existing._id, {
                ...args,
            });
            return existing._id;
        } else {
            // Create new log
            return await ctx.db.insert("daily_logs", {
                ...args,
            });
        }
    },
});

export const getDailyLogsByStudent = query({
    args: { studentId: v.id("students"), limit: v.optional(v.number()) },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("daily_logs")
            .withIndex("by_student_date", (q) => q.eq("studentId", args.studentId))
            .order("desc")
            .take(args.limit ?? 30);
    },
});

export const getDailyLogByDate = query({
    args: { studentId: v.id("students"), date: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("daily_logs")
            .withIndex("by_student_date", (q) => q.eq("studentId", args.studentId).eq("date", args.date))
            .first();
    },
});
