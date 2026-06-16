import { prisma } from "@/lib/prisma";
import type { ActionType } from "@prisma/client";

interface LogInput {
  userId: string;
  actionType: ActionType;
  entityType?: string | null;
  entityId?: string | null;
  description?: string | null;
  ipAddress?: string | null;
}

/**
 * Single entry point for the audit trail. Call from every mutating Server
 * Action. Failures are swallowed (logging must never break the primary
 * operation) but reported to the server console.
 */
export async function logActivity(input: LogInput): Promise<void> {
  try {
    await prisma.activityLog.create({
      data: {
        userId: input.userId,
        actionType: input.actionType,
        entityType: input.entityType ?? null,
        entityId: input.entityId ?? null,
        description: input.description ?? null,
        ipAddress: input.ipAddress ?? null,
      },
    });
  } catch (err) {
    console.error("[activity-log] failed to write entry", err);
  }
}
