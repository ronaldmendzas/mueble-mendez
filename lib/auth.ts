import { cookies } from "next/headers";

export const ADMIN_COOKIE = "mm_admin";

function secret(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return toHex(signature);
}

export async function createSessionToken(): Promise<string> {
  return `admin.${await sign("admin")}`;
}

export async function verifySessionToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token || !secret()) return false;
  const [payload, signature] = token.split(".");
  if (payload !== "admin" || !signature) return false;
  return signature === (await sign("admin"));
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE)?.value);
}
