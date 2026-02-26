import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Send a chat message.
 */
export const sendMessage = mutation({
    args: {
        conversationId: v.string(), // parentId_classId or similar
        senderId: v.id("users"),
        text: v.optional(v.string()),
        mediaUrl: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const timestamp = new Date().toISOString();
        return await ctx.db.insert("messages", {
            ...args,
            timestamp,
            readBy: [args.senderId],
        });
    },
});

/**
 * Get messages for a specific conversation.
 */
export const getMessages = query({
    args: { conversationId: v.string(), limit: v.optional(v.number()) },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("messages")
            .withIndex("by_conversation", (q) => q.eq("conversationId", args.conversationId))
            .order("desc")
            .take(args.limit ?? 50);
    },
});

/**
 * Mark all messages in a conversation as read by a user.
 */
export const markAsRead = mutation({
    args: { conversationId: v.string(), userId: v.id("users") },
    handler: async (ctx, args) => {
        const unreadMessages = await ctx.db
            .query("messages")
            .withIndex("by_conversation", (q) => q.eq("conversationId", args.conversationId))
            .collect();

        for (const msg of unreadMessages) {
            if (!msg.readBy.includes(args.userId)) {
                await ctx.db.patch(msg._id, {
                    readBy: [...msg.readBy, args.userId],
                });
            }
        }
    },
});
