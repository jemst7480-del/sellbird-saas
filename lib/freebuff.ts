import { createFreebuffNext } from "@freebuff/auth/next";

const baseUrl = process.env.APP_ORIGIN ?? "http://localhost:3000";
export const freebuff = createFreebuffNext({
  clientId: process.env.FREEBUFF_CLIENT_ID ?? "",
  baseUrl,
  allowInsecureLocalhost: baseUrl.startsWith("http://localhost") || baseUrl.startsWith("http://127.0.0.1"),
});
