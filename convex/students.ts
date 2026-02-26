import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Onboarding student logic:
 * 1. Ensure the parent exists.
 * 2. Create the student record.
 */
export const createStudent = mutation({
    args: {
        name: v.string(),
        nickname: v.string(),
        dateOfBirth: v.string(),
        gender: v.union(v.literal("L"), v.literal("P")),
        ageGroup: v.union(v.literal("1-2"), v.literal("2-4"), v.literal("4-6")),
        classRoom: v.string(),
        parentId: v.id("users"),
        photoUrl: v.optional(v.string()),
        medicalHistory: v.string(),
        allergies: v.array(v.string()),
        emergencyContact: v.array(
            v.object({ name: v.string(), phone: v.string(), relation: v.string() })
        ),
        documents: v.array(
            v.object({
                type: v.union(v.literal("KK"), v.literal("akta"), v.literal("other")),
                url: v.string(),
            })
        ),
        enrollmentDate: v.string(),
    },
    handler: async (ctx, args) => {
        // Simple check for parent (real check would use identity/RBAC)
        const parent = await ctx.db.get(args.parentId);
        if (!parent || parent.role !== "parent") {
            throw new Error("Invalid parent ID");
        }

        const studentId = await ctx.db.insert("students", {
            ...args,
            isActive: true,
        });

        return studentId;
    },
});

export const getStudentsByParent = query({
    args: { parentId: v.id("users") },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("students")
            .withIndex("by_parent", (q) => q.eq("parentId", args.parentId))
            .filter((q) => q.eq(q.field("isActive"), true))
            .collect();
    },
});

export const getStudentDetail = query({
    args: { studentId: v.id("students") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.studentId);
    },
});

export const listAllStudents = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("students").collect();
    },
});
