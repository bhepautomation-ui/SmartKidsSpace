import { action, mutation, query } from "./_generated/server";
import { api } from "./_generated/api";
import { v } from "convex/values";

/**
 * Action to generate AI insights and persist them to the database.
 */
export const generateAIInsights = action({
    args: {
        studentId: v.id("students"),
        period: v.string(), // "2025-02"
    },
    handler: async (ctx, args) => {
        // 1. Fetch assessments for the period
        const assessments = await ctx.runQuery(api.assessments.getAssessmentsByPeriod, {
            studentId: args.studentId,
            period: args.period,
        });

        if (!assessments || assessments.length === 0) {
            return "No assessment data found for this period.";
        }

        // 2. Identify low scores
        const lowPerformers = assessments.filter((a: any) => a.score < 3);

        // 3. Mock LLM Generation
        const generatedSummary = `Based on this month's tracking, focused attention on ${lowPerformers.length} development areas is recommended.`;
        const generatedRecommendations = [
            "Linguistik: Read high-contrast picture books and describe colors together.",
            "Motorik Halus: Practice using safety scissors to cut playdough shapes.",
            "Confidence: Encourage independent dressing with simple velcro shoes."
        ];

        // 4. Save to database using a mutation instead of just returning
        await ctx.runMutation(api.ai_insights.saveInsight, {
            studentId: args.studentId,
            period: args.period,
            summary: generatedSummary,
            recommendations: generatedRecommendations,
        });

        return { success: true };
    },
});

/**
 * Internal mutation to save generated insights.
 */
export const saveInsight = mutation({
    args: {
        studentId: v.id("students"),
        period: v.string(),
        summary: v.string(),
        recommendations: v.array(v.string())
    },
    handler: async (ctx, args) => {
        const existing = await ctx.db
            .query("ai_insights")
            .withIndex("by_student_period", q => q.eq("studentId", args.studentId).eq("period", args.period))
            .first();

        if (existing) {
            await ctx.db.patch(existing._id, {
                summary: args.summary,
                recommendations: args.recommendations,
                generatedAt: new Date().toISOString()
            });
            return existing._id;
        } else {
            return await ctx.db.insert("ai_insights", {
                ...args,
                generatedAt: new Date().toISOString(),
                feedbackGiven: false
            });
        }
    }
});

/**
 * Provide feedback on an AI Insight (Was this helpful?)
 */
export const provideFeedback = mutation({
    args: {
        insightId: v.id("ai_insights"),
        useful: v.boolean(),
        comment: v.optional(v.string())
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.insightId, {
            feedbackGiven: true,
            feedbackUseful: args.useful,
            feedbackComment: args.comment
        });
    }
});

/**
 * Get AI Insight for a student's period
 */
export const getInsight = query({
    args: { studentId: v.id("students"), period: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("ai_insights")
            .withIndex("by_student_period", q => q.eq("studentId", args.studentId).eq("period", args.period))
            .first();
    }
});
