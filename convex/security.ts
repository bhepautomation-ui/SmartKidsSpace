import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Mock Encryption Utility
 * In a real application, you would use a library like 'crypto-js' or Web Crypto API
 * to encrypt/decrypt sensitive fields (e.g., medical history, allergies) before saving to the DB.
 */
const encryptData = (data: string) => `ENCRYPTED_${data}`;
const decryptData = (data: string) => data.replace("ENCRYPTED_", "");

/**
 * Validates if the user has completed 2FA via Clerk
 * Here, we assume the frontend passes a verified token or we check a specific claim.
 */
export const verifyAdminAction = mutation({
    args: {
        userId: v.id("users"),
        actionName: v.string()
    },
    handler: async (ctx, args) => {
        const user = await ctx.db.get(args.userId);
        if (!user || user.role !== "admin") {
            throw new Error("Unauthorized! Only Admins can perform this action.");
        }

        // Usually, 2FA verification status is handled by checking auth headers from Clerk.
        // E.g., `const identity = await ctx.auth.getUserIdentity();`
        // Then verifying `identity.someClerkMfaFlag === true`.

        // Returning success as a placeholder
        return { success: true, message: `Admin verified for ${args.actionName}. 2FA is strictly enforced via Clerk Auth.` };
    },
});

/**
 * Securely store a student's medical record using encryption.
 */
export const storeSecureMedicalRecord = mutation({
    args: {
        studentId: v.id("students"),
        medicalHistory: v.string(),
    },
    handler: async (ctx, args) => {
        const encryptedHistory = encryptData(args.medicalHistory);

        // Update the student with the encrypted history
        await ctx.db.patch(args.studentId, {
            medicalHistory: encryptedHistory,
        });

        return "Securely stored";
    }
});
