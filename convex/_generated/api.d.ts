/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as ai_insights from "../ai_insights.js";
import type * as assessments from "../assessments.js";
import type * as audit from "../audit.js";
import type * as billings from "../billings.js";
import type * as chat from "../chat.js";
import type * as daily_logs from "../daily_logs.js";
import type * as export_ from "../export.js";
import type * as http from "../http.js";
import type * as incidents from "../incidents.js";
import type * as init from "../init.js";
import type * as inventory from "../inventory.js";
import type * as midtrans from "../midtrans.js";
import type * as n8n from "../n8n.js";
import type * as security from "../security.js";
import type * as students from "../students.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  ai_insights: typeof ai_insights;
  assessments: typeof assessments;
  audit: typeof audit;
  billings: typeof billings;
  chat: typeof chat;
  daily_logs: typeof daily_logs;
  export: typeof export_;
  http: typeof http;
  incidents: typeof incidents;
  init: typeof init;
  inventory: typeof inventory;
  midtrans: typeof midtrans;
  n8n: typeof n8n;
  security: typeof security;
  students: typeof students;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
