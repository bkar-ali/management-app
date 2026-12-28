import type { PrismaClient } from "../src/generated/prisma/client.js";

// Seed rows have fixed ids, which does not advance PostgreSQL's id counters.
// Without this, creating a new row fails with a duplicate id. Safe to re-run:
// it only moves each counter to the highest existing id.
const idColumns = {
  User: "userId",
  Team: "id",
  Project: "id",
  ProjectTeam: "id",
  Task: "id",
  TaskAssignment: "id",
  Attachment: "id",
  Comment: "id",
};

export async function resetSequences(
  prisma: Pick<PrismaClient, "$queryRawUnsafe">,
) {
  for (const [table, column] of Object.entries(idColumns)) {
    await prisma.$queryRawUnsafe(
      `SELECT setval(pg_get_serial_sequence('"${table}"', '${column}'), COALESCE(MAX("${column}"), 1), MAX("${column}") IS NOT NULL)::text FROM "${table}"`,
    );
  }
}
