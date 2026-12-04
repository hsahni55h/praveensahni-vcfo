import { z } from "zod";

// Treat empty strings (e.g. `KEY=` in a .env file) as "not set".
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.url().default("http://localhost:3000"),
  ),
  // Keep search engines out until launch. Set to "true" in production at launch.
  ALLOW_INDEXING: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .enum(["true", "false"])
      .default("false")
      .transform((value) => value === "true"),
  ),
  // Used from Step 5 (contact flow). Optional until then.
  RESEND_API_KEY: optional(z.string().min(1)),
  CONTACT_TO_EMAIL: optional(z.email()),
  TURNSTILE_SECRET_KEY: optional(z.string().min(1)),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: optional(z.string().min(1)),
});

export type Env = z.infer<typeof envSchema>;

/** Validate environment variables. Throws a readable error if any are invalid. */
export function parseEnv(source: Record<string, string | undefined> = process.env): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid environment variables:\n${problems}`);
  }
  return result.data;
}

export const env = parseEnv();
