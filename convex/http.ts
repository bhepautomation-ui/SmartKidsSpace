import { httpRouter } from "convex/server";
import { midtransWebhook } from "./midtrans";
import { exportPdf } from "./export";

const http = httpRouter();

http.route({
    path: "/midtrans/webhook",
    method: "POST",
    handler: midtransWebhook,
});

http.route({
    path: "/export/pdf",
    method: "GET",
    handler: exportPdf,
});

export default http;
