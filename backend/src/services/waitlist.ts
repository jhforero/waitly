import type { Env } from "../types.ts";

export interface ServiceResult {
  success: boolean;
  error?: string;
}

export async function addToWaitlist(
  _env: Env,
  email: string
): Promise<ServiceResult> {
  // TODO: replace with D1 once configured:
  // await _env.DB.prepare(
  //   "INSERT INTO waitlist (email, created_at) VALUES (?, ?)"
  // )
  //   .bind(email, new Date().toISOString())
  //   .run();

  console.log(`[Waitlist] Registered: ${email}`);
  return { success: true };
}
