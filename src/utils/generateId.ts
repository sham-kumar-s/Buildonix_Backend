import crypto from "crypto";

/**
 * Generate a custom ID with prefix
 * Format: PREFIX-xxxxxxxx (8 random hex characters)
 * @param prefix The prefix for the ID (e.g., "USR", "CLI", "FDB")
 * @returns Custom ID string
 */
export function generateCustomId(prefix: string): string {
  const randomHex = crypto.randomBytes(4).toString("hex");
  return `${prefix}-${randomHex}`;
}
