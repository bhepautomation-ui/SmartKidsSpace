import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

/**
 * Handle Midtrans Payment Gateway Webhooks
 * Expects JSON payload with order_id and transaction_status
 */
export const midtransWebhook = httpAction(async (ctx, request) => {
    try {
        const payload = await request.json();

        // In Midtrans, order_id is usually custom mapped. Here we assume it maps to our billingId.
        const { order_id, transaction_status } = payload;

        if (!order_id || !transaction_status) {
            return new Response("Invalid payload", { status: 400 });
        }

        // Determine internal status based on Midtrans status
        let internalStatus: "unpaid" | "pending" | "paid" = "unpaid";

        if (transaction_status === 'settlement' || transaction_status === 'capture') {
            internalStatus = "paid";
        } else if (transaction_status === 'pending') {
            internalStatus = "pending";
        }

        // Call the internal mutation to update the billing record
        // Note: In HTTP Actions we don't have direct access to `ctx.db` without calling an internal mutation.
        // Assuming `updateBillingStatus` is public or we should create an internal one.
        await ctx.runMutation(api.billings.updateBillingStatus, {
            billingId: order_id,
            status: internalStatus,
        });

        return new Response("Webhook processed", { status: 200 });

    } catch (error) {
        console.error("Error processing midtrans webhook:", error);
        return new Response("Webhook error", { status: 500 });
    }
});
