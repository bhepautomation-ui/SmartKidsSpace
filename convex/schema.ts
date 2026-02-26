import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        phone: v.optional(v.string()),
        avatarUrl: v.optional(v.string()),
        role: v.union(v.literal("admin"), v.literal("teacher"), v.literal("parent")),
        isActive: v.boolean(),
    }).index("by_clerkId", ["clerkId"]),

    students: defineTable({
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
        isActive: v.boolean(),
    }).index("by_parent", ["parentId"]),

    face_embeddings: defineTable({
        personId: v.union(v.id("users"), v.id("students")),
        personType: v.union(v.literal("student"), v.literal("parent"), v.literal("guardian")),
        embedding: v.array(v.number()), // 128-dim face vector
        photoUrl: v.string(), // reference photo
        label: v.string(), // "Ibu Budi", "Budi"
        isActive: v.boolean(),
    }).index("by_person", ["personId"]),

    indicators: defineTable({
        pillar: v.union(v.literal("ASAH"), v.literal("ASIH"), v.literal("ASUH"), v.literal("TEMPA")),
        subCategory: v.string(),
        name: v.string(),
        description: v.string(),
        ageGroups: v.array(v.union(v.literal("1-2"), v.literal("2-4"), v.literal("4-6"))),
        order: v.number(),
    }),

    assessments: defineTable({
        studentId: v.id("students"),
        teacherId: v.id("users"),
        indicatorId: v.id("indicators"),
        date: v.string(),
        score: v.union(v.literal(1), v.literal(2), v.literal(3), v.literal(4)),
        notes: v.string(), // VTT output
        period: v.string(), // e.g. "2025-02"
    }).index("by_student_period", ["studentId", "period"]),

    daily_logs: defineTable({
        studentId: v.id("students"),
        teacherId: v.id("users"),
        date: v.string(),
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
    }).index("by_student_date", ["studentId", "date"]),

    attendance: defineTable({
        userId: v.union(v.id("users"), v.id("students")),
        type: v.union(v.literal("student"), v.literal("teacher")),
        date: v.string(),
        checkIn: v.optional(v.string()),
        checkOut: v.optional(v.string()),
        status: v.union(v.literal("hadir"), v.literal("izin"), v.literal("sakit"), v.literal("alpha")),
        checkInMethod: v.union(v.literal("face"), v.literal("manual"), v.literal("qr")),
        checkInPhotoUrl: v.optional(v.string()),
        faceMatchConfidence: v.optional(v.number()),
    }).index("by_date_type", ["date", "type"]),

    pickup_logs: defineTable({
        studentId: v.id("students"),
        pickedUpBy: v.id("users"), // Guardian/Parent
        date: v.string(),
        time: v.string(),
        faceMatchConfidence: v.number(),
        photoUrl: v.string(),
        verifiedBy: v.id("users"), // Teacher that verified
        method: v.union(v.literal("face"), v.literal("manual")),
    }).index("by_student_date", ["studentId", "date"]),

    incidents: defineTable({
        studentId: v.id("students"),
        reportedBy: v.id("users"), // Teacher
        date: v.string(),
        time: v.string(),
        description: v.string(),
        actionTaken: v.string(),
        photos: v.array(v.string()),
        severity: v.union(v.literal("minor"), v.literal("moderate"), v.literal("major")),
        parentNotified: v.boolean(),
    }),

    inventory: defineTable({
        studentId: v.id("students"),
        itemName: v.string(),
        currentStock: v.number(),
        unit: v.string(),
        lowStockThreshold: v.number(),
        lastUpdated: v.string(),
        updatedBy: v.id("users"),
    }).index("by_student", ["studentId"]),

    messages: defineTable({
        conversationId: v.string(),
        senderId: v.id("users"),
        text: v.optional(v.string()),
        mediaUrl: v.optional(v.string()),
        readBy: v.array(v.id("users")),
        timestamp: v.string(),
    }).index("by_conversation", ["conversationId"]),

    billings: defineTable({
        studentId: v.id("students"),
        period: v.string(),
        amount: v.number(),
        status: v.union(v.literal("unpaid"), v.literal("pending"), v.literal("paid")),
        paymentGatewayRef: v.optional(v.string()),
        paidAt: v.optional(v.string()),
        receiptUrl: v.optional(v.string()),
    }).index("by_student_status", ["studentId", "status"]),

    audit_logs: defineTable({
        userId: v.id("users"), // Who made the change
        action: v.string(), // "UPDATE_MEDICAL", "RESOLVE_INCIDENT"
        entity: v.string(), // Table name or feature
        entityId: v.string(), // The ID of the modified record
        details: v.string(), // JSON string of old vs new values or description
        timestamp: v.string(),
    }).index("by_entity", ["entity", "entityId"]),

    ai_insights: defineTable({
        studentId: v.id("students"),
        period: v.string(),
        summary: v.string(),
        recommendations: v.array(v.string()),
        generatedAt: v.string(),
        feedbackGiven: v.boolean(),
        feedbackUseful: v.optional(v.boolean()),
        feedbackComment: v.optional(v.string()),
    }).index("by_student_period", ["studentId", "period"]),
});
