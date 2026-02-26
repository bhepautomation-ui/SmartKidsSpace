import { action } from "./_generated/server";
import { v } from "convex/values";

/**
 * Trigger an external n8n workflow for automation.
 * Example: sending an automated email or WhatsApp notification when a monthly report is ready.
 */
export const triggerAutomation = action({
    args: {
        workflowId: v.string(),
        payload: v.any(),
    },
    handler: async (ctx, args) => {
        // Replace with your actual n8n webhook URL
        const n8nWebhookUrl = `http://localhost:5678/webhook/${args.workflowId}`;

        try {
            const response = await fetch(n8nWebhookUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(args.payload),
            });

            if (!response.ok) {
                console.warn(`n8n webhook returned non-OK status: ${response.status}`);
                return { success: false, status: response.status };
            }

            const result = await response.json();
            return { success: true, result };
        } catch (e: any) {
            console.error("Failed to trigger n8n workflow:", e);
            return { success: false, error: e.message };
        }
    },
});
